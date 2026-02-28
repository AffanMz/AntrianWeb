<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ControllerItem;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/insertOrder', [ControllerItem::class, 'insertSalesOrder'])->name('insertOrder.post');
Route::get('/customers', [ControllerItem::class, 'getPelanggan'])->name('customer.get');