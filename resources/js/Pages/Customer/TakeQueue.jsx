import { useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function TakeQueue({ service }) {

    console.log(window.Laravel?.user);
    const { post, processing } = useForm();
    const [number, setNumber] = useState(null);

    const takeQueue = () => {
        post(`/queue/take/${service.id}`, {
            onSuccess: (page) => {
                setNumber(page.props.flash?.queue_number);
            }
        });
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
            
            <h1 className="text-2xl font-bold mb-8">
                Ambil Antrian - {service.name}
            </h1>

            <button
                onClick={takeQueue}
                disabled={processing}
                className="bg-green-600 text-white px-8 py-6 text-2xl rounded"
            >
                Ambil Nomor
            </button>

            {number && (
                <div className="mt-8 text-4xl font-bold text-blue-600">
                    Nomor Anda: {number}
                </div>
            )}

        </div>
    );
}