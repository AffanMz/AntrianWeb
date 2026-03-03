<?php


use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\LoginAuth;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\QueueController;
use App\Http\Controllers\AuthController;
use App\Models\Queue;
use App\Models\Service;


Route::get('/', function () {

    if (Auth::guard('sales')->check()) {

        $data = Auth::guard('sales')->user();

        $role = $data->role;

        if ($role === 'superadmin') {
            return redirect('/services');
        }

        if ($role === 'admin') {
            return redirect('/admin');
        }

        if ($role === 'display') {
            return redirect('/display');
        }

        if ($role === 'customer') {
            return redirect('/customer');
        }
    }
            
    return redirect('/showlogin');

});

// Route::post('/login', [LoginAuth::class, 'login'])->name('login.attempt');
// Route::post('/logout', [LoginAuth::class, 'logout'])->name('logout');


Route::get('/showlogin', [AuthController::class, 'showLogin'])
    ->name('login')
    ->middleware('guest');

Route::post('/login', [AuthController::class, 'login'])
    ->middleware('guest');

Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth');

    
        // ===== SERVICE CRUD =====
    Route::get('/services-index', [ServiceController::class, 'index']);
    Route::post('/services', [ServiceController::class, 'store']);
    Route::put('/services/{service}', [ServiceController::class, 'update']);
    Route::delete('/services/{service}', [ServiceController::class, 'destroy']);
    Route::post('/services/{service}/reset', [ServiceController::class, 'reset']);

    // ===== QUEUE (CUSTOMER) =====
    Route::post('/queue/take/{service}', [QueueController::class, 'take']);

    // ===== QUEUE (ADMIN) =====
    Route::post('/queue/call', [QueueController::class, 'call']);
    Route::post('/queue/recall', [QueueController::class, 'recall']);
    Route::post('/queue/done', [QueueController::class, 'done']);

    Route::get('/services', function () {
        return Inertia::render('SuperAdmin/Services', [
            'services' => Service::orderBy('id')->get(),
            'auth' => Auth::guard('sales')->user()
        ]);
    });

    // ADMIN
    Route::get('/admin', function () {
        return Inertia::render('Admin/SelectService', [
            'services' => Service::where('is_active', true)->get()
        ]);
    });

    // DISPLAY
    Route::get('/display', function () {
        return Inertia::render('Display/SelectService', [
            'services' => Service::where('is_active', true)->get()
        ]);
    });

    // CUSTOMER
    Route::get('/customer', function () {
        return Inertia::render('Customer/SelectService', [
            'services' => Service::where('is_active', true)->get()
        ]);
    });

    Route::get('/admin/{service}', function (Service $service) {
        return Inertia::render('Admin/Panel', ['service' => $service]);
    });

    Route::get('/display/{service}', function (Service $service) {

        $currentQueue = Queue::where('service_id', $service->id)
            ->where('status', 'called')
            ->latest('called_at')
            ->first();

        return Inertia::render('Display/Screen', [
            'service' => $service,
            'currentQueue' => $currentQueue
        ]);

    });

    Route::get('/customer/{service}', function (Service $service) {
        return Inertia::render('Customer/TakeQueue', ['service' => $service]);
    });

Route::middleware('auth:sales')->group(function () {


    // Route::post('/queue/take/{lobby}', [ControllerItem::class, 'takeAntrian'])->name('ambil.get');
    // Route::post('/admin/call', [ControllerItem::class, 'callAntrian'])->name('panggil.get');
    // Route::post('/admin/recall', [ControllerItem::class, 'recallAntrian'])->name('panggilUlang.get');
    // Route::post('/admin/done', [ControllerItem::class, 'doneAntrian'])->name('selesai.get');

    // Route::get('/customers', [ControllerItem::class, 'getPelanggan'])->name('customer.get');
    // Route::get('/show-salesrekap', [ControllerItem::class, 'SalesRekap'])->name('salesRekap-data.get');
    // Route::get('/show-income', [ControllerItem::class, 'IncomeNota'])->name('show-income.get');
    // Route::get('/show-detilnota', [ControllerItem::class, 'DetilNota'])->name('show-data.get');
    // Route::get('/show-data', [ControllerItem::class, 'getSisaPiutang'])->name('show-data.get');
    // Route::get('/get-kategori', [ControllerItem::class, 'getKategori'])->name('kategori.get');
    // Route::get('/orders', [ControllerItem::class, 'getItems'])->name('items.get');
    // Route::get('/order-item', [ControllerItem::class, 'getItem'])->name('item.get');
    // Route::get('/master-customers', [ControllerItem::class, 'getMasterPelanggan'])->name('master_customer.get');
    // Route::get('/master-barang', [ControllerItem::class, 'getMasterBarang'])->name('master_Barang.get');
    // Route::get('/sisa-so', [ControllerItem::class, 'getSisaSo'])->name('sisaSo.get');
    // Route::get('/sisadetail-so', [ControllerItem::class, 'getSisaDetailSo'])->name('sisaDetailSo.get');
    

    
    // Route::post('/insertOrder', [ControllerItem::class, 'insertSalesOrder'])->name('insertOrder.post');
    // Route::post('/updateDetailOrder', [ControllerItem::class, 'updateDetailOrder'])->name('updateDetailOrder.post');
    // Route::post('/getSales', [ControllerItem::class, 'getSales'])->name('getSales.post');

    Route::get('/dashboard-page', function () {
        return Inertia::render('DashboardPage', ['title' => 'Selamat Datang,', 'total' => 0]);
    })->name('dashboard-page');

    // Route::get('/pelanggan', function () {
    //     return Inertia::render('Pelanggan', ['title' => 'Katalog Pelanggan']);
    // })->name('pelanggan');

    // Route::get('/order', function () {
    //     return Inertia::render('Order', ['title' => 'Sales Order']);
    // })->name('order');

    // Route::get('/barang', function () {
    //     return Inertia::render('Barang', ['title' => 'Katalog Barang']);
    // })->name('barang');

    // Route::get('/profile', function () {
    //     return Inertia::render('Profil', ['title' => 'Profile User']);
    // })->name('profile');
});
