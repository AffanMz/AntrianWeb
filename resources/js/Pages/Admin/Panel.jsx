import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import axios from "axios";


export default function Panel({ service }) {

    console.log(window.Laravel?.user);
    const [counter, setCounter] = useState(null);
    const [activeQueue, setactiveQueue] = useState(null);

    const { post, processing } = useForm();

    const callQueue = async () => {
        if (!counter) return alert('Pilih loket dulu');
        if (activeQueue != null) return alert('Selesaikan Antrian Saat Ini');

        const res = await axios.post("/queue/call", {
            service_id: service.id, counter_number: counter
        });

        setactiveQueue(res.data);        
    };

    const recallQueue = async () => {
        if (!counter) return alert('Pilih loket dulu');

        const res = await axios.post("/queue/recall", {
            service_id: service.id, counter_number: counter
        });

        console.log(res);
    };

    const doneQueue = async () => {
        if (!counter) return alert('Pilih loket dulu');

        const res = await axios.post("/queue/done", {
            service_id: service.id, counter_number: counter
        });

        setactiveQueue(null);
    };

    return (
        <div className="p-6 max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">
                Admin Panel - {service.name}
            </h1>

            {/* Pilih Loket */}
            <div className="mb-6">
                <h2 className="font-semibold mb-2">Pilih Loket: {counter}</h2>
                <h2 className="font-semibold mb-2">Layanan Saat Ini: {activeQueue?.queue_number}</h2>
                <div className="flex gap-3">
                    {[1,2,3,4].map(num => (
                        <button
                            key={num}
                            onClick={() => setCounter(num)}
                            className={`px-4 py-2 rounded ${
                                counter === num
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-200'
                            }`}
                        >
                            Loket {num}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tombol Aksi */}
            <div className="flex gap-4">
                <button
                    onClick={callQueue}
                    disabled={processing}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Panggil
                </button>

                <button
                    onClick={recallQueue}
                    disabled={processing}
                    className="bg-yellow-500 text-white px-4 py-2 rounded"
                >
                    Panggil Ulang
                </button>

                <button
                    onClick={doneQueue}
                    disabled={processing}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                >
                    Selesai
                </button>
            </div>
        </div>
    );
}