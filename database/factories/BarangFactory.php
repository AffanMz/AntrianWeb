<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\KategoriBarang;

class BarangFactory extends Factory
{
    public function definition(): array
    {
        return [
            'kode_barang' => 'BRG' . fake()->unique()->numberBetween(100, 999),
            'nama_barang' => $this->faker->words(3, true),
            'kode_kategori' => KategoriBarang::inRandomOrder()->first()->kode_kategori ?? 'KT001',
            'harga_satuan' => $this->faker->randomFloat(2, 10000, 500000),
            'satuan' => $this->faker->randomElement(['pcs', 'box', 'pack']),
        ];
    }
}
