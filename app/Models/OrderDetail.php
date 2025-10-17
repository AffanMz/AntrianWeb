<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderDetail extends Model
{
    use HasFactory;

    protected $table = 'order_detail';
    protected $primaryKey = 'id_detail';
    public $incrementing = true;

    protected $fillable = [
        'id_order','kode_barang','jumlah','harga','dpp','ppn','total', 'disc_rp', 'disc_per', 'disc_nilaiper'
    ];

    public function order()
    {
        return $this->belongsTo(OrderHeader::class, 'id_order', 'id_order');
    }

    public function barang()
    {
        return $this->belongsTo(Barang::class, 'kode_barang', 'kode_barang');
    }
}