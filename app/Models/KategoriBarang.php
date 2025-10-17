<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class KategoriBarang extends Model
{
    use HasFactory;

    protected $table = 'masJenis';
    protected $primaryKey = 'jenis';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = ['jenis','keterangan'];

    public function barang()
    {
        return $this->hasMany(Barang::class, 'jenis', 'jenis');
    }

    // public function orderHeader()
    // {
    //     return $this->hasMany(Barang::class, 'kode_kategori', 'kode_kategori');
    // }
}
