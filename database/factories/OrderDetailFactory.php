<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\OrderHeader;
use App\Models\Barang;

class OrderDetailFactory extends Factory
{
    public function definition(): array
    {
        $barang = Barang::inRandomOrder()->first() ?? Barang::factory()->create();
        $jumlah = $this->faker->numberBetween(1, 20);
        $harga = $barang->harga_satuan;
        $dpp = $jumlah * $harga;
        $ppn = $dpp * 0.11; // contoh PPN 11%
        $total = $dpp + $ppn;

        return [
            'id_order' => OrderHeader::inRandomOrder()->first()->id_order ?? OrderHeader::factory(),
            'kode_barang' => $barang->kode_barang,
            'jumlah' => $jumlah,
            'harga' => $harga,
            'dpp' => $dpp,
            'ppn' => $ppn,
            'total' => $total,
        ];
    }
}