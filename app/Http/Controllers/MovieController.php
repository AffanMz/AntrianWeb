<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class MovieController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    public function fetchMovies(Request $request)
    {
        $apiKey = env('OMDB_API_KEY'); // Simpan token kamu di .env
        $search = $request->input('search', 'Naruto'); // Default search jika tidak ada input

        $response = Http::get('http://www.omdbapi.com/', [
            'apikey' => $apiKey,
            's' => $search, // 's' untuk pencarian film berdasarkan judul
            'type' => 'movie',
            'page' => 1, // OMDb support pagination, halaman 1-100
        ]);

        if ($response->successful()) {
            $data = $response->json();

            if (isset($data['Search'])) {
                return response()->json([
                    'success' => true,
                    'movies' => $data['Search']
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => $data['Error'] ?? 'No results found'
                ]);
            }
        }

        return response()->json([
            'success' => false,
            'message' => 'API request failed'
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
