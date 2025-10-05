<?php

namespace App\Http\Controllers;

use App\Models\FavoriteCity;
use Illuminate\Http\Request;

class FavoriteCityController extends Controller
{
    /**
     * Get all favorite cities for authenticated user
     */
    public function index(Request $request)
    {
        $favorites = $request->user()->favoriteCities()->get();

        return response()->json([
            'success' => true,
            'data' => $favorites,
        ]);
    }

    /**
     * Add a city to favorites
     */
    public function store(Request $request)
    {
        $request->validate([
            'city_name' => 'required|string|max:255',
            'country' => 'nullable|string|max:255',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
        ]);

        // Check if already exists
        $exists = FavoriteCity::where('user_id', $request->user()->id)
            ->where('city_name', $request->city_name)
            ->exists();

        if ($exists) {
            return response()->json([
                'success' => false,
                'message' => 'City already in favorites',
            ], 409);
        }

        $favorite = FavoriteCity::create([
            'user_id' => $request->user()->id,
            'city_name' => $request->city_name,
            'country' => $request->country,
            'latitude' => $request->latitude,
            'longitude' => $request->longitude,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'City added to favorites',
            'data' => $favorite,
        ], 201);
    }

    /**
     * Remove a city from favorites
     */
    public function destroy(Request $request, $id)
    {
        $favorite = FavoriteCity::where('user_id', $request->user()->id)
            ->where('id', $id)
            ->first();

        if (!$favorite) {
            return response()->json([
                'success' => false,
                'message' => 'Favorite city not found',
            ], 404);
        }

        $favorite->delete();

        return response()->json([
            'success' => true,
            'message' => 'City removed from favorites',
        ]);
    }
}
