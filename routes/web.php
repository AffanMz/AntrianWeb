<?php

use App\Http\Controllers\ControllerItem;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\LoginAuth;
use App\Http\Controllers\MovieController;

Route::get('/', function () {
    if (Auth::guard('sales')->check()) {
        return redirect()->route('beranda');
    }
    return Inertia::render('LoginPage', ['title' => 'Login']);
})->name('login');

Route::post('/login', [LoginAuth::class, 'login'])->name('login.attempt');
Route::post('/logout', [LoginAuth::class, 'logout'])->name('logout');


Route::middleware('auth:sales')->group(function () {
    

    Route::get('/customers', [ControllerItem::class, 'getPelanggan'])->name('customer.get');
    Route::get('/show-salesrekap', [ControllerItem::class, 'SalesRekap'])->name('salesRekap-data.get');
    Route::get('/show-income', [ControllerItem::class, 'IncomeNota'])->name('show-income.get');
    Route::get('/show-detilnota', [ControllerItem::class, 'DetilNota'])->name('show-data.get');
    Route::get('/show-data', [ControllerItem::class, 'getSisaPiutang'])->name('show-data.get');
    Route::get('/get-kategori', [ControllerItem::class, 'getKategori'])->name('kategori.get');
    Route::get('/orders', [ControllerItem::class, 'getItems'])->name('items.get');
    Route::get('/order-item', [ControllerItem::class, 'getItem'])->name('item.get');
    Route::get('/master-customers', [ControllerItem::class, 'getMasterPelanggan'])->name('master_customer.get');
    Route::get('/master-barang', [ControllerItem::class, 'getMasterBarang'])->name('master_Barang.get');
    Route::get('/sisa-so', [ControllerItem::class, 'getSisaSo'])->name('sisaSo.get');
    Route::get('/sisadetail-so', [ControllerItem::class, 'getSisaDetailSo'])->name('sisaDetailSo.get');
    

    
    Route::post('/insertOrder', [ControllerItem::class, 'insertSalesOrder'])->name('insertOrder.post');
    Route::post('/updateDetailOrder', [ControllerItem::class, 'updateDetailOrder'])->name('updateDetailOrder.post');
    Route::post('/getSales', [ControllerItem::class, 'getSales'])->name('getSales.post');

    Route::get('/beranda', function () {
        return Inertia::render('Beranda', ['title' => 'Selamat Datang,']);
    })->name('beranda');

    Route::get('/pelanggan', function () {
        return Inertia::render('Pelanggan', ['title' => 'Katalog Pelanggan']);
    })->name('pelanggan');

    Route::get('/order', function () {
        return Inertia::render('Order', ['title' => 'Sales Order']);
    })->name('order');

    Route::get('/barang', function () {
        return Inertia::render('Barang', ['title' => 'Katalog Barang']);
    })->name('barang');

    Route::get('/profile', function () {
        return Inertia::render('Profil', ['title' => 'Profile User']);
    })->name('profile');
});
