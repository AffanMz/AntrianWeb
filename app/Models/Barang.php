<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Barang extends Model
{
    use HasFactory;

    protected $table = 'stock';
    protected $primaryKey = 'no_stock';
    public $incrementing = false;
    protected $keyType = 'string';

    // protected $fillable = ['no_stock','nm_stock','jenis','hrg_beli','sat1', 'isi1'];
    protected $fillable = ['no_stock','nm_stock','jenis','hrg_beli','sat1', 'saldo', 'isi1'];

    public function kategori()
    {
        return $this->belongsTo(KategoriBarang::class, 'jenis', 'jenis');
    }

    // public function stokGudang()
    // {
    //     return $this->hasMany(StockGudang::class, 'kode_barang', 'kode_barang');
    // }
}
