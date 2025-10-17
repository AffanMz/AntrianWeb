<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class PelangganFactory extends Factory
{
    public function definition(): array
    {
        return [
            'kode_pelanggan' => 'PLG' . fake()->unique()->numberBetween(100, 999),
            'nama_toko' => $this->faker->company(),
            'nama_pemilik' => $this->faker->name(),
            'alamat' => $this->faker->address(),
            'top' => $this->faker->numberBetween(7, 30),
            'plafon' => $this->faker->randomFloat(2, 1000000, 100000000),
            'sisa_piutang' => $this->faker->randomFloat(2, 0, 5000000),
        ];
    }
}
