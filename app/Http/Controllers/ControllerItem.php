<?php

namespace App\Http\Controllers;

use App\Models\Barang;
use App\Models\Pelanggan;
use App\Models\OrderDetail;
use App\Models\OrderHeader;
use Illuminate\Http\Request;
use App\Models\KategoriBarang;
use App\Models\Sales;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Date;

class ControllerItem extends Controller
{
    public function getKategori() {
        $data = KategoriBarang::orderby('jenis', 'asc')->get();
        return $data;
    }

    public function getItems(Request $request)
    {
        $tglAwal = $request->input('tgl_awal', Carbon::today()->toDateString());
        $tglAkhir = $request->input('tgl_akhir', Carbon::today()->toDateString());

        $kodeSales = auth("sales")->user()->kode_sales; // sales dari user login
        $Sales = auth("sales")->user(); // sales dari user login
        $kategori = $request->input('kode_kategori'); // opsional

        $query = OrderHeader::with(['details.barang', 'pelanggan'])
            ->where('kode_sales', $kodeSales)
            ->whereBetween('tgl_order', [
            Carbon::parse($tglAwal)->startOfDay(),
            Carbon::parse($tglAkhir)->endOfDay()
        ]);

        if ($kategori) {
            $query->where('kode_kategori', $kategori);
        }

        $orders = $query->orderby('no_order', 'desc')->get();

        // Hitung total keseluruhan
        $totalDpp = $orders->sum('total_dpp');
        $totalPpn = $orders->sum('total_ppn');
        $totalNetto = $orders->sum('total_netto');

        return response()->json([
            'orders' => $orders,
            'summary' => [
                'dpp' => $totalDpp,
                'ppn' => $totalPpn,
                'total' => $totalNetto,
            ],
            'sales' => $Sales
        ]);
    }

    public function getItem(Request $request)
    {

        $kodeSales = auth("sales")->user()->kode_sales; // sales dari user login
        $Sales = auth("sales")->user(); // sales dari user login

        $query = OrderHeader::with(['details.barang', 'pelanggan', 'kategori'])
            ->where('kode_sales', $kodeSales)
            ->where('no_order', $request->no_order);

        $orders = $query->orderby('no_order', 'desc')->get();

        return response()->json($orders);
    }
    
    public function getPelanggan(Request $request)
    {
        $search = $request->input('search');
        $limit = $request->input('limit', 50); // default 100 data
        $query = Pelanggan::query();
        $search = $request->input('search');

        if (!empty($search)) {
            $columns = ['ID_CUST', 'NM_CUST'];

            $query->where(function ($q) use ($search, $columns) {
                foreach ($columns as $col) {
                    $q->orWhere($col, 'LIKE', "%{$search}%");
                }
            });
        }

        $pelanggan = $query->paginate($limit);

        return response()->json($pelanggan);
    }

    public function getMasterPelanggan(Request $request)
    {
        $search = $request->input('search');
        $query = Pelanggan::query();

        if (!empty($search)) {
            $columns = ['kode_pelanggan', 'nama_toko'];

            $query->where(function ($q) use ($search, $columns) {
                foreach ($columns as $col) {
                    $q->orWhere($col, 'LIKE', "%{$search}%");
                }
            });
        }

        $pelanggan = $query->get();

        return response()->json($pelanggan);
    }

    public function getMasterBarang(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status');
        $kategori = $request->input('kategori');
        $limit = $request->input('limit', 50);
        $query = Barang::query();


        if (!empty($search)) {
            $columns = ['ID_CUST', 'NM_CUST'];

            $query->where(function ($q) use ($search, $columns) {
                foreach ($columns as $col) {
                    $q->orWhere($col, 'LIKE', "%{$search}%");
                }
            });
        }


        if (!empty($search)) {
            $columns = ['no_stock', 'nm_stock'];

            $query->where(function ($q) use ($search, $columns) {
                foreach ($columns as $col) {
                    $q->orWhere($col, 'LIKE', "%{$search}%");
                }
            });
        }

        if ($kategori != "Semua Kategori") {
            $query->where('jenis', $kategori);
        }

        if ($status != "Campur") {
            if ($status == "Ada") {
                $query->where('saldo', '>=', 1);
            } else {
                $query->where(function ($q) {
                    $q->where('saldo', '<=', 0)
                    ->orWhereNull('saldo');
                });
            }
        }

        $barang = $query->paginate($limit);

        return response()->json($barang);
    }

    

    public function getSisaPiutang(Request $request)
    {
        $data = DB::select("
                    SELECT * 
                    FROM TF_RincianNotaPiutang(:kode, :param2, :param3, :tglAwal, :tglAkhir, :tglAwal2, :tglAkhir2, :flag)
                    WHERE sisa_nota <> 0
                ", [
                    'kode' => $request->kode_pelanggan,
                    'param2' => $request->nama_pelanggan,
                    'param3' => $request->no_nota,
                    'tglAwal' => Carbon::parse($request->awalTanggal)->format('Y.m.d'),
                    'tglAkhir' => Carbon::parse($request->sampaiTanggal)->format('Y.m.d'),
                    'tglAwal2' => Carbon::parse($request->tglbayar1)->format('Y.m.d'),
                    'tglAkhir2' => Carbon::parse($request->tglbayar2)->format('Y.m.d'),
                    'flag' => 0,
                ]);

        return response()->json($data);
    }

    public function SalesRekap(Request $request)
    {
        $sales = auth("sales")->user();
        $data = DB::select("
                    SELECT id_sales, nm_sales, jual, retur, total 
                    FROM TF_RekapOmsetSales(:param3, :tglAwal, :tglAkhir)", 
                    [
                        'param3' => $sales->ID_SALES,
                        'tglAwal' => Carbon::parse($request->awalTanggal)->format('Y.m.d'),
                        'tglAkhir' => Carbon::parse($request->sampaiTanggal)->format('Y.m.d'),
                    ]
                );

        return response()->json($data);
    }

    public function IncomeNota(Request $request)
    {
        $sales = auth("sales")->user();
        $data = DB::query();
        $data->select("
            SELECT id_sales, nm_sales, no_nota, tgl_nota, trx, id_cust, nm_cust, alamat, kota, totdpp, totppn, total, 
                NULL AS ListItem
            FROM TF_NotaOmsetSales(:param3, :tglAwal, :tglAkhir)",
            [
                'param3' => $sales->ID_SALES,
                'tglAwal' => Carbon::parse($request->awalTanggal)->format('Y.m.d'),
                'tglAkhir' => Carbon::parse($request->sampaiTanggal)->format('Y.m.d'),
            ]
        );

        $nota = $data->paginate(50);

        return response()->json($nota);
    }

    public function DetilNota(Request $request)
    {
        $data = DB::select("
                    SELECT kode, nama_brg, qty, sat, harga, disc1, jumlah from 
                    FROM TF_GetDetailNota(:param3)", 
                    [
                        'param3' => $request->noNota,
                    ]
                );

        return response()->json($data);
    }


    public function insertSalesOrder(Request $request)
    {
        $sales = auth("sales")->user();
       
        $year  = date('y'); // 2 digit tahun
        $month = date('m'); // 2 digit bulan

        // cari order terakhir di bulan dan tahun ini
        $lastOrder = OrderHeader::whereYear('tgl_order', date('Y'))
            ->whereMonth('tgl_order', date('m'))
            ->orderBy('id_order', 'desc')
            ->first();

        if ($lastOrder) {
            // ambil 3 digit terakhir counter
            $lastCounter = (int) substr($lastOrder->no_order, -3);
            $counter = str_pad($lastCounter + 1, 3, '0', STR_PAD_LEFT);
        } else {
            $counter = '001'; // reset jika bulan baru
        }

        $noOrder = "SO{$year}{$month}{$counter}";



        try {
            DB::transaction(function () use ($request, $noOrder, $sales) {
                // simpan header
                $orderHeader = OrderHeader::create([
                    'no_order' => $noOrder, 
                    'tgl_order' => now(),
                    'kode_kategori' => $request->header['kode_divisi'],
                    'kode_sales' => $sales->kode_sales,
                    'kode_pelanggan' => $request->header['kode_pelanggan'],
                    'total_dpp' => collect($request->details)->sum(fn($d) => $d['total']),
                    'total_ppn' => collect($request->details)->sum(fn($d) => 11/111 * $d['total']),
                    'total_netto' => collect($request->details)->sum(fn($d) => $d['totalNet']),
                    'status' => 'DRAFT',
                ]);

                // simpan details
                foreach ($request->details as $d) {
                    OrderDetail::create([
                        'id_order' => $orderHeader->id_order,
                        'no_stock' => $d['no_stock'],
                        'jumlah' => $d['jumlah'],
                        'harga' => $d['harga'],
                        'dpp' => $d['harga'] * $d['jumlah'],
                        'ppn' => 11/111 * $d['total'],
                        'total' => $d['totalNet'],
                        'disc_rp' => $d['discRp'],
                        'disc_per' => $d['discPer'],
                        'disc_nilaiper' => ($d['total'] * ($d['discPer']/100)),
                    ]);
                }
            });

            // kalau sukses
            return response()->json([
                'status' => true,
                'proses' => 'create',
                'no_order' => $noOrder,
                'massage' => "Berhasil membuat Order"
            ]);

        } catch (\Throwable $e) {
            // kalau gagal
            return response()->json([
                'status' => false,
                'proses' => 'create',
                'error' => $e->getMessage(), // bisa dihapus di production
                'massage' => "Gagal membuat Order"
            ], 500);
        }
    }
}
