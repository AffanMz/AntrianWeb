<?php

namespace App\Http\Controllers;

use App\Models\Sales;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;

class LoginAuth extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'kode_sales' => ['required'],
            'password' => ['required'],
        ]);

        $data = Sales::where([['kode_sales', $request->kode_sales], ['password', $request->password]])->first();
        
	    if ($data) {
            
            Auth::guard('sales')->login($data);
            
            return redirect()->intended('/dashboard-page');
        }
        
        return back()->withErrors([
            'kode_sales' => 'Kode sales atau password salah.',
        ])->onlyInput('kode_sales');
    }


    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/'); // arahkan ke login page
    }
}