<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\Sales;


class AuthController extends Controller
{
    // Tampilkan halaman login
    public function showLogin()
    {
        return Inertia::render('LoginPage');
    }

    // Proses login
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'kode_sales' => ['required','email'],
            'password' => ['required'],
        ]);

        $data = Sales::where([['email', $request->kode_sales], ['password', $request->password]])->first();
        
	    if ($data) {

            Auth::guard('sales')->login($data);

            $role = $data->role;

            if ($role === 'superadmin') {
                return redirect('/services');
            }

            if ($role === 'admin') {
                return redirect('/admin');
            }

            if ($role === 'display') {
                return redirect('/display');
            }

            if ($role === 'customer') {
                return redirect('/customer');
            }

            return redirect('/dashboard');
        }

        return back()->withErrors([
            'email' => 'Email atau password salah.',
        ]);
    }

    // Logout
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }
}