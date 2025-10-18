<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StockGudang extends Model
{
    protected $table = 'stock_gudangs'; // sesuai nama tabel migrasi

    public function barang()
    {
        return $this->belongsTo(Barang::class);
    }

    public function gudang()
    {
        return $this->belongsTo(Gudang::class);
    }
}
