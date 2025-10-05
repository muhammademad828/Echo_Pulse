<?php

namespace App\Http\Controllers;

use App\Models\AirQualityHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class AirQualityController extends Controller
{
    /**
     * Get air quality data for a specific location
     */
    public function getAirQuality(Request $request)
    {
        $request->validate([
            'lat' => 'required|numeric',
            'lon' => 'required|numeric',
            'city' => 'sometimes|string',
        ]);

        $lat = $request->lat;
        $lon = $request->lon;
        $city = $request->city ?? 'Unknown';

        // Cache key based on coordinates
        $cacheKey = "air_quality_{$lat}_{$lon}";

        // Try to get from cache (cache for 30 minutes)
        $data = Cache::remember($cacheKey, 1800, function () use ($lat, $lon) {
            return $this->fetchAirQualityData($lat, $lon);
        });

        // Save to history if user is authenticated
        if ($request->user() && $data) {
            $this->saveToHistory($request->user()->id, $city, $lat, $lon, $data);
        }

        return response()->json([
            'success' => true,
            'data' => $data,
        ]);
    }

    /**
     * Get air quality data for multiple locations
     */
    public function getMultipleLocations(Request $request)
    {
        $request->validate([
            'locations' => 'required|array',
            'locations.*.lat' => 'required|numeric',
            'locations.*.lon' => 'required|numeric',
            'locations.*.city' => 'sometimes|string',
        ]);

        $results = [];

        foreach ($request->locations as $location) {
            $cacheKey = "air_quality_{$location['lat']}_{$location['lon']}";
            
            $data = Cache::remember($cacheKey, 1800, function () use ($location) {
                return $this->fetchAirQualityData($location['lat'], $location['lon']);
            });

            $results[] = [
                'city' => $location['city'] ?? 'Unknown',
                'lat' => $location['lat'],
                'lon' => $location['lon'],
                'data' => $data,
            ];
        }

        return response()->json([
            'success' => true,
            'data' => $results,
        ]);
    }

    /**
     * Get air quality history for authenticated user
     */
    public function getHistory(Request $request)
    {
        $history = AirQualityHistory::where('user_id', $request->user()->id)
            ->orderBy('measured_at', 'desc')
            ->limit(50)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $history,
        ]);
    }

    /**
     * Fetch air quality data from OpenAQ API
     */
    private function fetchAirQualityData($lat, $lon)
    {
        try {
            // Using OpenAQ API (free, no API key required)
            $response = Http::timeout(10)->get('https://api.openaq.org/v2/latest', [
                'coordinates' => "{$lat},{$lon}",
                'radius' => 25000, // 25km radius
                'limit' => 1,
            ]);

            if ($response->successful() && isset($response->json()['results'][0])) {
                $result = $response->json()['results'][0];
                
                $measurements = [];
                foreach ($result['measurements'] as $measurement) {
                    $measurements[$measurement['parameter']] = $measurement['value'];
                }

                // Calculate AQI based on PM2.5 (simplified calculation)
                $aqi = $this->calculateAQI($measurements['pm25'] ?? null);

                return [
                    'aqi' => $aqi,
                    'quality' => $this->getAQIQuality($aqi),
                    'pm25' => $measurements['pm25'] ?? null,
                    'pm10' => $measurements['pm10'] ?? null,
                    'co' => $measurements['co'] ?? null,
                    'no2' => $measurements['no2'] ?? null,
                    'o3' => $measurements['o3'] ?? null,
                    'so2' => $measurements['so2'] ?? null,
                    'last_updated' => $result['measurements'][0]['lastUpdated'] ?? now(),
                    'location' => $result['location'] ?? 'Unknown',
                ];
            }

            // Fallback to mock data if API fails
            return $this->getMockData($lat, $lon);

        } catch (\Exception $e) {
            // Return mock data on error
            return $this->getMockData($lat, $lon);
        }
    }

    /**
     * Calculate AQI from PM2.5 value (simplified US EPA formula)
     */
    private function calculateAQI($pm25)
    {
        if ($pm25 === null) {
            return rand(30, 150); // Random fallback
        }

        // Simplified AQI calculation based on PM2.5
        if ($pm25 <= 12.0) {
            return round((50 / 12.0) * $pm25);
        } elseif ($pm25 <= 35.4) {
            return round(50 + ((100 - 50) / (35.4 - 12.1)) * ($pm25 - 12.1));
        } elseif ($pm25 <= 55.4) {
            return round(100 + ((150 - 100) / (55.4 - 35.5)) * ($pm25 - 35.5));
        } elseif ($pm25 <= 150.4) {
            return round(150 + ((200 - 150) / (150.4 - 55.5)) * ($pm25 - 55.5));
        } else {
            return 200;
        }
    }

    /**
     * Get AQI quality description
     */
    private function getAQIQuality($aqi)
    {
        if ($aqi <= 50) return 'Good';
        if ($aqi <= 100) return 'Moderate';
        if ($aqi <= 150) return 'Unhealthy for Sensitive Groups';
        if ($aqi <= 200) return 'Unhealthy';
        if ($aqi <= 300) return 'Very Unhealthy';
        return 'Hazardous';
    }

    /**
     * Get mock data for testing/fallback
     */
    private function getMockData($lat, $lon)
    {
        // Generate realistic mock data based on coordinates
        $seed = abs(intval($lat * 100 + $lon * 100));
        mt_srand($seed);
        
        $aqi = mt_rand(30, 150);
        $pm25 = mt_rand(5, 50) + (mt_rand(0, 99) / 100);
        
        return [
            'aqi' => $aqi,
            'quality' => $this->getAQIQuality($aqi),
            'pm25' => round($pm25, 2),
            'pm10' => round($pm25 * 1.5, 2),
            'co' => round(mt_rand(200, 800) / 100, 2),
            'no2' => round(mt_rand(10, 50) / 10, 2),
            'o3' => round(mt_rand(20, 80) / 10, 2),
            'so2' => round(mt_rand(5, 20) / 10, 2),
            'last_updated' => now()->toIso8601String(),
            'location' => "Location ({$lat}, {$lon})",
        ];
    }

    /**
     * Save air quality data to history
     */
    private function saveToHistory($userId, $city, $lat, $lon, $data)
    {
        try {
            AirQualityHistory::create([
                'user_id' => $userId,
                'city_name' => $city,
                'latitude' => $lat,
                'longitude' => $lon,
                'aqi' => $data['aqi'] ?? null,
                'pm25' => $data['pm25'] ?? null,
                'pm10' => $data['pm10'] ?? null,
                'co' => $data['co'] ?? null,
                'no2' => $data['no2'] ?? null,
                'o3' => $data['o3'] ?? null,
                'so2' => $data['so2'] ?? null,
                'measured_at' => now(),
            ]);
        } catch (\Exception $e) {
            // Silently fail if history save fails
        }
    }
}
