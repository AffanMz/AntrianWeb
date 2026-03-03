<?php

namespace App\Http\Controllers;

use App\Models\Barang;
use App\Models\Pelanggan;
use App\Models\Queue;
use App\Models\OrderDetail;
use App\Models\OrderHeader;
use Illuminate\Http\Request;
use App\Models\KategoriBarang;
use App\Models\Sales;
use App\Models\Lobby;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Date;
use App\Events\QueueCalled;


class ControllerItem extends Controller
{
     public function takeAntrian($lobbyId)
    {
        $lobby = Lobby::findOrFail($lobbyId);

        $lastQueue = Queue::where('lobby_id', $lobbyId)
            ->whereDate('created_at', today())
            ->latest()
            ->first();

        $number = 1;

        if ($lastQueue) {
            $number = intval(substr($lastQueue->queue_number, 1)) + 1;
        }

        $queueNumber = $lobby->code . str_pad($number, 3, '0', STR_PAD_LEFT);

        $queue = Queue::create([
            'lobby_id' => $lobbyId,
            'queue_number' => $queueNumber
        ]);

        return view('ticket', compact('queue'));
    }

    public function callAntrian()
    {
        $admin = auth("sales")->user();
        $counter = $admin->counter;

        $queue = Queue::where('lobby_id', 1)
            ->where('status', 'waiting')
            ->oldest()
            ->first();

        if (!$queue) return back();

        $queue->update([
            'status' => 'called',
            'counter_id' => $counter->id,
            'called_at' => now()
        ]);

        broadcast(new QueueCalled($queue, $counter));

        return back();
    }

    public function recallAntrian()
    {
        $admin = auth("sales")->user();

        $queue = Queue::where('counter_id', $admin->counter_id)
            ->where('status', 'called')
            ->latest()
            ->first();

        if ($queue) {
            broadcast(new QueueCalled($queue, $admin->counter));
        }

        return back();
    }

    public function done()
    {
        $admin = auth("sales")->user();

        $queue = Queue::where('counter_id', $admin->counter_id)
            ->where('status', 'called')
            ->latest()
            ->first();

        if ($queue) {
            $queue->update(['status' => 'done']);
        }

        return back();
    }

    public function getKategori() {
        $data = KategoriBarang::orderby('jenis', 'asc')->get();
        return $data;
    }

    public function getCurrentUser() {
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
        $aktif = $request->input('aktif');
        $sales = $request->input('sales');
        $limit = $request->input('limit', 50); // default 100 data
        $query = Pelanggan::query();
        $search = $request->input('search');
        $id_sales = auth("sales")->user();

        if (!empty($search)) {
            $columns = ['ID_CUST', 'NM_CUST'];

            $query->where(function ($q) use ($search, $columns) {
                foreach ($columns as $col) {
                    $q->orWhere($col, 'LIKE', "%{$search}%");
                }
            });
        }

        if (!empty($aktif)) {
            $query->where('AKTIF', $aktif);
        }

        if (!empty($sales)) {
            $query->where('ID_SALES', $id_sales->ID_SALES);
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

    public function getSales(Request $request)
    {
        $sales = auth("sales")->user(); 
        $pelanggan = Sales::where("ID_SALES", $sales->id_sales)->first();

        return response()->json($pelanggan);
    }

    public function getSisaDetailSo(Request $request)
    {
        $rows = collect(DB::select("
            select * from kontrak_DET Where NO_BUKTI = :kode
        ", [
            'kode'     => $request->no_nota == "" ? "%" : $request->no_nota,
        ]));
        
        return response()->json($rows);
    }

    public function getSisaSo(Request $request)
    {
        $sales = auth("sales")->user();

        
        $rows = collect(DB::select("
        SELECT * 
        FROM TF_RekapSisaSO(:kode, :param2, :param3, :tglAwal, :tglAkhir, :nostock, :nmstock)
        ", [
            'kode'     => $request->no_nota == "" ? "%" : $request->no_nota,
            'param2'  => $sales->ID_SALES,
            'param3'  => $request->kode_cust == "" ? "%" : $request->kode_cust,
            'tglAwal' => Carbon::parse($request->awalTanggal)->format('Y-m-d'),
            'tglAkhir'=> Carbon::parse($request->sampaiTanggal)->format('Y-m-d'),
            'nostock' => $request->no_stock == "" ? "%" : $request->no_stock,
            'nmstock' => $request->nm_stock == "" ? "%" : $request->nm_stock,
        ]));
        
        // =====================
        // HEADER (unique per nota)
        // =====================
        $header = $rows
            ->groupBy('no_bukti')
            ->map(function ($items) {

                $row = $items->first();

                $query = Barang::where('no_stock', $row->no_stock)->first();

                $allowEdit = ! $items->contains(function ($item) {
                    return ($item->finish == 1) || ($item->qtyJual >= 1);
                });

                $headNilaiSo = $items->sum('nilai_so');
                $headNilaiJual = $items->sum('nilai_jual');
                $headNilaiRetur = $items->sum('nilai_retur');
                $headNilaiSisa = $items->sum('nilai_sisa');

                return [
                    'no_bukti'   => $row->no_bukti,
                    'tgl_bukti'  => $row->tgl_bukti,
                    'kode_sales' => $row->kode_sales,
                    'nama_sales' => $row->nama_sales,
                    'kode_cust'  => $row->kode_cust,
                    'nama_cust'  => $row->nama_cust,
                    'allowedit'      => $allowEdit,
                    'kategori'      => $query->jenis,
                    'head_nilai_so'  => $headNilaiSo,
                    'head_nilai_jual'  => $headNilaiJual,
                    'head_nilai_retur'  => $headNilaiRetur,
                    'head_nilai_sisa'  => $headNilaiSisa,
                ];
            })
            ->sortByDesc('no_bukti')
            ->values(); // reset index

        // =====================
        // HEAD ONLY
        // =====================
        if ($request->boolean('headonly')) {
            return response()->json([
                'header' => $header
            ]);
        }

        // =====================
        // DETAILS (all rows)
        // =====================
        $details = $rows->map(function ($row) {
            return [
                'no_bukti'     => $row->no_bukti,
                'no_stock'     => $row->no_stock,
                'nm_stock'     => $row->nm_stock,
                'qtySO'        => $row->qtySO,
                'qtyJual'      => $row->qtyJual,
                'qtyRetur'     => $row->qtyRetur,
                'sisa'         => $row->sisa,
                'sat'          => $row->sat,
                'nilai_so'     => $row->nilai_so,
                'nilai_jual'   => $row->nilai_jual,
                'nilai_retur'  => $row->nilai_RETUR,
                'nilai_sisa'   => $row->nilai_sisa,
            ];
        });

        return response()->json([
            'headers'  => $header,
            'details' => $details
        ]);
    }


    public function getMasterBarang(Request $request)
    {
        $search = $request->input('search');
        $aktif = $request->input('aktif');
        $status = $request->input('status');
        $kategori = $request->input('kategori');
        $limit = $request->input('limit', 50);
        $query = Barang::query();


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

        if (!empty($aktif)) {
            $query->where('aktif', $aktif);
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

        return response()->json([
            'sales' => $sales,
            'rekap' => $data 
        ]);
    }

    public function IncomeNota(Request $request)
    {
        $sales = auth("sales")->user();
        $data = DB::select("
            SELECT id_sales, nm_sales, no_nota, tgl_nota, trx, id_cust, nm_cust, alamat, kota, totdpp, totppn, total 
            FROM TF_NotaOmsetSales(:param3, :tglAwal, :tglAkhir)",
            [
                'param3' => $sales->ID_SALES,
                'tglAwal' => Carbon::parse($request->awalTanggal)->format('Y.m.d'),
                'tglAkhir' => Carbon::parse($request->sampaiTanggal)->format('Y.m.d'),
            ]
        );

        return response()->json($data);
    }

    public function DetilNota(Request $request)
    {
        $data = DB::select("
                    SELECT kode, nama_brg, qty, sat, harga, disc1, jumlah 
                    FROM TF_GetDetailNota(:param3)", 
                    [
                        'param3' => $request->noNota,
                    ]
                );

        return response()->json($data);
    }


    public function updateDetailOrder(Request $request)
    {
        try {

            DB::transaction(function () use ($request) {
                DB::statement("
                    EXEC SP_CRUD_SO_DET 
                        ?,
                        ?,
                        ?, 
                        ?, 
                        ?, 
                        ?, 
                        ?,
                        ?
                ", [
                    "",
                    $request->id_urut,
                    $request->no_nota,
                    $request->detail['kode_barang'],    // kobar
                    $request->detail['jumlah'],      // qty
                    $request->detail['jumlahbns'] ?? 0,  // qty bonus
                    $request->detail['harga'],       // harga
                    $request->detail['disc_per'],     // disc %
                ]);

                
            });

            $Details = DB::table('KONTRAK_DET')->where([['NO_BUKTI', $request->no_nota,], ['IDXURUT', $request->id_urut]])->get();

            // SUKSES
            return response()->json([
                'status' => true,
                'proses' => 'update',
                'message' => "Berhasil update Sales Order",
                'details' => $Details
            ]);

        } catch (\Throwable $e) {

            // GAGAL
            return response()->json([
                'status' => false,
                'proses' => 'create',
                'error' => $e->getMessage(),
                'message' => "Gagal membuat Sales Order"
            ], 500);
        }
    }

    public function insertSalesOrder(Request $request)
    {
        $sales = auth("sales")->user();

        try {

            DB::transaction(function () use ($request, $sales, &$noOrder) {

                // ====== 1. Insert HEADER via SP ======
                $tglOrder = now()->format("Y.m.d");

                $headerResult = DB::select("EXEC SP_CRUD_SO ?, ?, ?, ?, ?, ?, ?, ?", 
                [
                    'BARU',
                    '',
                    $tglOrder,
                    (string) $sales->ID_SALES,
                    (string) ($request->header['kode_divisi'] ?? ''),
                    (string) ($request->header['ID_CUST'] ?? ''),
                    (int) ($request->header['TEMPO'] ?? 0),
                    (string) ($request->header['keterangan'] ?? ''),
                ]);

                // dd($headerResult);

                // SP harus return no bukti
                if (!$headerResult || !isset($headerResult[0]->nomor)) {
                    throw new \Exception("SP Header tidak mengembalikan no bukti!");
                }

                // dd($request->header, $request->details, $headerResult);

                $noOrder = $headerResult[0]->nomor;



                // ====== 2. Insert DETAIL via SP ======
                foreach ($request->details as $d) {

                    DB::statement("
                        EXEC SP_CRUD_SO_DET 
                            ?,
                            ?,
                            ?, 
                            ?, 
                            ?, 
                            ?, 
                            ?,
                            ?
                    ", [
                        'BARU',
                        0,
                        $noOrder,
                        $d['kode_barang'],    // kobar
                        $d['jumlah'],      // qty
                        $d['jumlahbns'] ?? 0,  // qty bonus
                        $d['harga'],       // harga
                        $d['disc_per'],     // disc %
                    ]);
                }
            });

            $Head = DB::table('KONTRAK_HEAD')->where('NO_BUKTI', $noOrder)->first();

            $Details = DB::table('KONTRAK_DET')->where('NO_BUKTI', $noOrder)->get();

            // SUKSES
            return response()->json([
                'status' => true,
                'proses' => 'create',
                'no_order' => $noOrder,
                'message' => "Berhasil membuat Sales Order",
                'header' => $Head,
                'details' => $Details
            ]);

        } catch (\Throwable $e) {

            // GAGAL
            return response()->json([
                'status' => false,
                'proses' => 'create',
                'error' => $e->getMessage(),
                'message' => "Gagal membuat Sales Order"
            ], 500);
        }
    }
    

}
