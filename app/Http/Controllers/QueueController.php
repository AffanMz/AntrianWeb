<?php

namespace App\Http\Controllers;

use App\Models\Queue;
use App\Events\QueueCalled;
use App\Models\Service;
use Illuminate\Http\Request;
use Carbon\Carbon;

class QueueController extends Controller
{
    // =========================
    // CUSTOMER - AMBIL ANTRIAN
    // =========================
    public function take(Service $service)
    {
        $todayCount = Queue::where('service_id', $service->id)
            ->whereDate('created_at', Carbon::today())
            ->count();

        $nextNumber = $todayCount + 1;

        $queueNumber = $service->code . str_pad($nextNumber, 3, '0', STR_PAD_LEFT);

        $queue = Queue::create([
            'service_id' => $service->id,
            'queue_number' => $queueNumber,
            'status' => 'waiting'
        ]);

        return redirect()->back()->with('queue_number', $queueNumber);
    }

    // =========================
    // ADMIN - PANGGIL
    // =========================
    public function call(Request $request)
    {
        $request->validate([
            'service_id' => 'required',
            'counter_number' => 'required'
        ]);

        $queue = Queue::where('service_id', $request->service_id)
            ->where('status', 'waiting')
            ->orderBy('id')
            ->first();

        if (!$queue) {
            return response()->json(['message'=>'No queue'], 404);
        }

        $queue->update([
            'status' => 'called',
            'counter_number' => $request->counter_number,
            'called_at' => now()
        ]);

        return $queue;
    }

    // =========================
    // ADMIN - PANGGIL ULANG
    // =========================
    public function recall(Request $request)
    {
        $request->validate([
            'service_id' => 'required',
            'counter_number' => 'required'
        ]);

        $queue = Queue::where('service_id', $request->service_id)
            ->where('counter_number', $request->counter_number)
            ->where('status', 'called')
            ->latest('called_at')
            ->first();

        if (!$queue) {
            return response()->json(['message'=>'No active queue'], 404);
        }

        $queue->update([
            'called_at' => now()
        ]);

        event(new QueueCalled($queue));

        return $queue;
    }

    // =========================
    // ADMIN - SELESAI
    // =========================
    public function done(Request $request)
    {
        $request->validate([
            'service_id' => 'required',
            'counter_number' => 'required'
        ]);

        $queue = Queue::where('service_id', $request->service_id)
            ->where('counter_number', $request->counter_number)
            ->where('status', 'called')
            ->first();

        if (!$queue) {
            return response()->json(['message'=>'No active queue'], 404);
        }

        $queue->update([
            'status' => 'done'
        ]);

        event(new QueueCalled($queue));

        return $queue;
    }
}
