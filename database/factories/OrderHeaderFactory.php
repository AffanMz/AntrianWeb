<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Sales;
use App\Models\Pelanggan;
use App\Models\KategoriBarang;

class OrderHeaderFactory extends Factory
{
    public function definition(): array
    {
        $kode_sales = Sales::inRandomOrder()->first()->kode_sales ?? 'AF001';
        $kode_pelanggan = Pelanggan::inRandomOrder()->first()->kode_pelanggan ?? 'AR001';
        $kode_kategori = KategoriBarang::inRandomOrder()->first()->kode_kategori ?? 'KT001';

        return [
            'no_order' => 'SO' . now()->format('ym') . str_pad($this->faker->unique()->numberBetween(1, 9999), 4, '0', STR_PAD_LEFT),
            'tgl_order' => $this->faker->date(),
            'kode_kategori' => $kode_kategori,
            'kode_sales' => $kode_sales,
            'kode_pelanggan' => $kode_pelanggan,
            'total_dpp' => $this->faker->randomFloat(2, 100000, 10000000),
            'total_ppn' => $this->faker->randomFloat(2, 10000, 1000000),
            'total_netto' => $this->faker->randomFloat(2, 200000, 12000000),
            'status' => $this->faker->randomElement(['DRAFT','WAITING_APPROVAL','APPROVED']),
        ];
    }
}
