<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderHeader extends Model
{
    use HasFactory;

    protected $table = 'order_header';
    protected $primaryKey = 'id_order';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'no_order','tgl_order','kode_kategori','kode_sales','kode_pelanggan',
        'total_dpp','total_ppn','total_netto','status'
    ];

    public function details()
    {
        return $this->hasMany(OrderDetail::class, 'id_order', 'id_order');
    }

    public function sales()
    {
        return $this->belongsTo(Sales::class, 'kode_sales', 'kode_sales');
    }

    public function pelanggan()
    {
        return $this->belongsTo(Pelanggan::class, 'kode_pelanggan', 'kode_pelanggan');
    }

    public function kategori()
    {
        return $this->belongsTo(KategoriBarang::class, 'kode_kategori', 'kode_kategori');
    }
}
