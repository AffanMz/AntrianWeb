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

    protected $visible = [
        'ID_CUST', 'NM_CUST', 'ALAMAT1', 'ALAMAT2', 'KOTA', 'TELP', 'EMAIL', 'saldo', 'NotaPiutang', 'TEMPO', 'PLAFON', "disc_Sanitary", "disc_Fitting", "AKTIF", "ID_SALES"
    ];

    protected $fillable = [
        'ID_CUST','NM_CUST','ALAMAT1','ALAMAT2','KOTA','TELP','EMAIL', 'saldo', 'NotaPiutang', 'TEMPO', 'PLAFON', "disc_Sanitary", "disc_Fitting", "AKTIF", "ID_SALES"
    ];

    protected $appends = ['NotaPiutang'];

    // public function orders()
    // {
    //     return $this->hasMany(OrderHeader::class, 'kode_pelanggan', 'kode_pelanggan');
    // }


    public function getNotaPiutangAttribute()
    {
        return []; // default kosong, nanti bisa diisi lewat API lain
    }
}