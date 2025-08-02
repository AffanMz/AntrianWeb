<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MovieController;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Beranda', ['title' => 'Selamat Datang,']);
});

Route::get('/pelanggan', function () {
    return Inertia::render('Pelanggan', ['title' => 'Katalog Pelanggan']);
});

Route::get('/order', function () {
    return Inertia::render('Order', ['title' => 'Sales Order']);
});
Route::get('/barang', function () {
    return Inertia::render('Order', ['title' => 'Katalog Barang']);
});
Route::get('/profile', function () {
    return Inertia::render('Order', ['title' => 'Profile']);
});
