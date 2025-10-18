<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // Sales
        // Schema::create('sales', function (Blueprint $table) {
        //     $table->string('kode_sales', 10)->primary();
        //     $table->string('nama_sales', 100);
        //     $table->string('username', 50)->unique();
        //     $table->string('password');
        //     $table->string('email', 100)->nullable();
        //     $table->string('no_hp', 20)->nullable();
        //     $table->timestamps();
        // });

        // // Pelanggan
        // Schema::create('pelanggan', function (Blueprint $table) {
        //     $table->string('kode_pelanggan', 10)->primary();
        //     $table->string('nama_toko', 150);
        //     $table->string('nama_pemilik', 100)->nullable();
        //     $table->text('alamat')->nullable();
        //     $table->integer('top')->nullable();
        //     $table->decimal('plafon', 18, 2)->nullable();
        //     $table->decimal('sisa_piutang', 18, 2)->default(0);
        //     $table->timestamps();
        // });

        // // Kategori Barang
        // Schema::create('kategori_barang', function (Blueprint $table) {
        //     $table->string('kode_kategori', 10)->primary();
        //     $table->string('nama_kategori', 100);
        //     $table->timestamps();
        // });

        // // Barang
        // Schema::create('barang', function (Blueprint $table) {
        //     $table->string('kode_barang', 15)->primary();
        //     $table->string('nama_barang', 150);
        //     $table->string('kode_kategori', 10);
        //     $table->decimal('harga_satuan', 18, 2);
        //     $table->string('satuan', 50)->nullable();
        //     $table->timestamps();

        //     $table->foreign('kode_kategori')->references('kode_kategori')->on('kategori_barang');
        // });

        // // Gudang
        // Schema::create('gudang', function (Blueprint $table) {
        //     $table->string('kode_gudang', 10)->primary();
        //     $table->string('nama_gudang', 100);
        //     $table->text('lokasi')->nullable();
        //     $table->timestamps();
        // });

        // // Stok Gudang
        // Schema::create('stok_gudang', function (Blueprint $table) {
        //     $table->id('id_stok');
        //     $table->string('kode_barang', 15);
        //     $table->string('kode_gudang', 10);
        //     $table->integer('qty')->default(0);
        //     $table->timestamps();

        //     $table->foreign('kode_barang')->references('kode_barang')->on('barang');
        //     $table->foreign('kode_gudang')->references('kode_gudang')->on('gudang');
        //     $table->unique(['kode_barang', 'kode_gudang']);
        // });

        // // Kartu Stok
        // Schema::create('kartu_stok', function (Blueprint $table) {
        //     $table->id('id_mutasi');
        //     $table->string('kode_barang', 15);
        //     $table->string('kode_gudang', 10);
        //     $table->date('tgl_mutasi');
        //     $table->enum('jenis_transaksi', ['PEMBELIAN','PENJUALAN','RETUR','ADJ']);
        //     $table->string('no_ref', 30)->nullable();
        //     $table->integer('qty_masuk')->default(0);
        //     $table->integer('qty_keluar')->default(0);
        //     $table->integer('saldo')->default(0);
        //     $table->timestamps();

        //     $table->foreign('kode_barang')->references('kode_barang')->on('barang');
        //     $table->foreign('kode_gudang')->references('kode_gudang')->on('gudang');
        // });

        // // Order Header
        // Schema::create('order_header', function (Blueprint $table) {
        //     $table->id('id_order');
        //     $table->string('no_order', 20)->unique();
        //     $table->date('tgl_order');
        //     $table->string('kode_kategori', 10);
        //     $table->string('kode_sales', 10);
        //     $table->string('kode_pelanggan', 10);
        //     $table->decimal('total_dpp', 18, 2)->default(0);
        //     $table->decimal('total_ppn', 18, 2)->default(0);
        //     $table->decimal('total_netto', 18, 2)->default(0);
        //     $table->enum('status', ['DRAFT','WAITING_APPROVAL','APPROVED','REJECTED'])->default('DRAFT');
        //     $table->timestamps();

        //     $table->foreign('kode_kategori')->references('kode_kategori')->on('kategori_barang');
        //     $table->foreign('kode_sales')->references('kode_sales')->on('sales');
        //     $table->foreign('kode_pelanggan')->references('kode_pelanggan')->on('pelanggan');
        // });

        // // Order Detail
        // Schema::create('order_detail', function (Blueprint $table) {
        //     $table->id('id_detail');
        //     $table->unsignedBigInteger('id_order');
        //     $table->string('kode_barang', 15);
        //     $table->integer('jumlah');
        //     $table->decimal('harga', 18, 2);
        //     $table->decimal('dpp', 18, 2)->default(0);
        //     $table->decimal('ppn', 18, 2)->default(0);
        //     $table->decimal('total', 18, 2)->default(0);
        //     $table->timestamps();

        //     $table->foreign('id_order')->references('id_order')->on('order_header')->onDelete('cascade');
        //     $table->foreign('kode_barang')->references('kode_barang')->on('barang');
        // });
    }

    public function down(): void
    {
        // Schema::dropIfExists('order_detail');
        // Schema::dropIfExists('order_header');
        // Schema::dropIfExists('kartu_stok');
        // Schema::dropIfExists('stok_gudang');
        // Schema::dropIfExists('gudang');
        // Schema::dropIfExists('barang');
        // Schema::dropIfExists('kategori_barang');
        // Schema::dropIfExists('pelanggan');
        // Schema::dropIfExists('sales');
    }
};
