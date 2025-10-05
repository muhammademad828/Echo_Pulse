<?php

namespace App\Http\Controllers;

use App\Models\ChatMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class ChatController extends Controller
{
    /**
     * Send a message to the chatbot
     */
    public function sendMessage(Request $request)
    {
        $request->validate([
            'message' => 'required|string|max:1000',
            'session_id' => 'nullable|string',
        ]);

        $message = $request->message;
        $sessionId = $request->session_id ?? Str::uuid();

        // Get bot response
        $response = $this->getBotResponse($message);

        // Save to database if user is authenticated
        if ($request->user()) {
            ChatMessage::create([
                'user_id' => $request->user()->id,
                'message' => $message,
                'response' => $response,
                'session_id' => $sessionId,
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'message' => $message,
                'response' => $response,
                'session_id' => $sessionId,
            ],
        ]);
    }

    /**
     * Get chat history for authenticated user
     */
    public function getHistory(Request $request)
    {
        $request->validate([
            'session_id' => 'nullable|string',
        ]);

        $query = ChatMessage::where('user_id', $request->user()->id);

        if ($request->session_id) {
            $query->where('session_id', $request->session_id);
        }

        $history = $query->orderBy('created_at', 'asc')->get();

        return response()->json([
            'success' => true,
            'data' => $history,
        ]);
    }

    /**
     * Get bot response (using OpenAI API or fallback to rule-based)
     */
    private function getBotResponse($message)
    {
        $openaiKey = env('OPENAI_API_KEY');

        // Try OpenAI API if key is available
        if ($openaiKey) {
            try {
                $response = Http::timeout(15)
                    ->withHeaders([
                        'Authorization' => 'Bearer ' . $openaiKey,
                        'Content-Type' => 'application/json',
                    ])
                    ->post('https://api.openai.com/v1/chat/completions', [
                        'model' => 'gpt-3.5-turbo',
                        'messages' => [
                            [
                                'role' => 'system',
                                'content' => 'You are Echo Bot, an environmental assistant specialized in air quality, pollution, and environmental health. Provide helpful, accurate information about air quality, pollutants, and their health effects. Keep responses concise and informative.'
                            ],
                            [
                                'role' => 'user',
                                'content' => $message
                            ]
                        ],
                        'max_tokens' => 200,
                        'temperature' => 0.7,
                    ]);

                if ($response->successful()) {
                    return $response->json()['choices'][0]['message']['content'];
                }
            } catch (\Exception $e) {
                // Fall through to rule-based response
            }
        }

        // Fallback to rule-based responses
        return $this->getRuleBasedResponse($message);
    }

    /**
     * Get rule-based response (fallback when OpenAI is not available)
     */
    private function getRuleBasedResponse($message)
    {
        $message = strtolower($message);

        // Air Quality Index (AQI) questions
        if (str_contains($message, 'aqi') || str_contains($message, 'air quality index')) {
            return "The Air Quality Index (AQI) is a standardized indicator of air quality. It ranges from 0-500:\n\n" .
                   "• 0-50: Good (Green)\n" .
                   "• 51-100: Moderate (Yellow)\n" .
                   "• 101-150: Unhealthy for Sensitive Groups (Orange)\n" .
                   "• 151-200: Unhealthy (Red)\n" .
                   "• 201-300: Very Unhealthy (Purple)\n" .
                   "• 301+: Hazardous (Maroon)";
        }

        // PM2.5 questions
        if (str_contains($message, 'pm2.5') || str_contains($message, 'pm 2.5')) {
            return "PM2.5 refers to fine particulate matter with a diameter of 2.5 micrometers or less. These tiny particles can penetrate deep into the lungs and even enter the bloodstream, causing serious health issues including respiratory and cardiovascular problems. Main sources include vehicle emissions, industrial processes, and wildfires.";
        }

        // PM10 questions
        if (str_contains($message, 'pm10') || str_contains($message, 'pm 10')) {
            return "PM10 refers to particulate matter with a diameter of 10 micrometers or less. While larger than PM2.5, these particles can still be inhaled and cause respiratory problems. Common sources include dust from roads, construction sites, and agricultural activities.";
        }

        // CO questions
        if (str_contains($message, 'carbon monoxide') || str_contains($message, ' co ')) {
            return "Carbon Monoxide (CO) is a colorless, odorless gas produced by incomplete combustion of fossil fuels. It's particularly dangerous because it reduces oxygen delivery to the body's organs. Main sources include vehicle exhaust, gas appliances, and industrial processes.";
        }

        // NO2 questions
        if (str_contains($message, 'no2') || str_contains($message, 'nitrogen dioxide')) {
            return "Nitrogen Dioxide (NO2) is a reddish-brown gas that forms from vehicle emissions and power plants. It can irritate airways, worsen respiratory diseases, and contribute to the formation of smog and acid rain. Long-term exposure is linked to increased respiratory infections.";
        }

        // O3 questions
        if (str_contains($message, 'ozone') || str_contains($message, 'o3')) {
            return "Ground-level Ozone (O3) is a harmful air pollutant formed when sunlight reacts with pollutants from vehicles and industry. Unlike the protective ozone layer in the upper atmosphere, ground-level ozone can trigger asthma, reduce lung function, and cause respiratory inflammation.";
        }

        // SO2 questions
        if (str_contains($message, 'so2') || str_contains($message, 'sulfur dioxide')) {
            return "Sulfur Dioxide (SO2) is a gas produced by burning fossil fuels containing sulfur, particularly coal and oil. It can cause respiratory problems, especially in people with asthma, and contributes to acid rain formation.";
        }

        // Health effects
        if (str_contains($message, 'health') || str_contains($message, 'effect')) {
            return "Poor air quality can cause various health effects:\n\n" .
                   "• Short-term: Eye irritation, coughing, shortness of breath\n" .
                   "• Long-term: Reduced lung function, cardiovascular disease, cancer\n" .
                   "• Vulnerable groups: Children, elderly, people with respiratory conditions\n\n" .
                   "Protect yourself by monitoring AQI, staying indoors during high pollution, and using air purifiers.";
        }

        // Protection/Prevention
        if (str_contains($message, 'protect') || str_contains($message, 'prevent') || str_contains($message, 'safe')) {
            return "To protect yourself from air pollution:\n\n" .
                   "• Monitor daily AQI levels\n" .
                   "• Limit outdoor activities when AQI is high\n" .
                   "• Use N95 masks in polluted areas\n" .
                   "• Keep windows closed during high pollution\n" .
                   "• Use indoor air purifiers\n" .
                   "• Avoid exercising near busy roads";
        }

        // Sources of pollution
        if (str_contains($message, 'source') || str_contains($message, 'cause')) {
            return "Main sources of air pollution include:\n\n" .
                   "• Transportation: Vehicle emissions\n" .
                   "• Industry: Factories and power plants\n" .
                   "• Agriculture: Livestock and fertilizers\n" .
                   "• Natural: Wildfires, dust storms, volcanic activity\n" .
                   "• Residential: Heating, cooking, waste burning";
        }

        // NASA/Satellite data
        if (str_contains($message, 'nasa') || str_contains($message, 'satellite')) {
            return "NASA uses satellites like Aura, Terra, and Aqua to monitor global air quality from space. These satellites measure various pollutants including ozone, nitrogen dioxide, and aerosols. This data helps scientists track pollution patterns, predict air quality, and understand climate change impacts.";
        }

        // Default response
        return "I'm Echo Bot, your environmental assistant! I can help you understand:\n\n" .
               "• Air Quality Index (AQI) and what it means\n" .
               "• Pollutants like PM2.5, PM10, CO, NO2, O3, SO2\n" .
               "• Health effects of air pollution\n" .
               "• How to protect yourself from poor air quality\n" .
               "• Sources of air pollution\n\n" .
               "What would you like to know?";
    }
}
