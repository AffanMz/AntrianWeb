<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Queue;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    // List semua service
    public function index()
    {
        return Service::all();
    }

    // Tambah service
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'code' => 'required|unique:services'
        ]);

        return Service::create($request->only('name','code'));
    }

    // Update service
    public function update(Request $request, Service $service)
    {
        $service->update($request->only('name','code'));
        return $service;
    }

    // Hapus service
    public function destroy(Service $service)
    {
        $service->delete();
        return response()->json(['message'=>'Service deleted']);
    }

    // Reset antrian (hapus semua queue service ini hari ini)
    public function reset(Service $service)
    {
        Queue::where('service_id', $service->id)->delete();

        return response()->json(['message'=>'Queue reset']);
    }
}
