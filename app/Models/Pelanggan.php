<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pelanggan extends Model
{
    use HasFactory;

    protected $table = 'MASCUSTOMER';
    protected $primaryKey = 'ID_CUST';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'ID_CUST','NM_CUST','ALAMAT1','ALAMAT2','KOTA','TELP','EMAIL', 'saldo', 'ItemsPiutang'
    ];

    // public function orders()
    // {
    //     return $this->hasMany(OrderHeader::class, 'kode_pelanggan', 'kode_pelanggan');
    // }
}