import { router } from '@inertiajs/react';

export default function SelectService({ services }) {

    return (
        <div className="min-h-screen bg-black text-white p-10">
            <h1 className="text-4xl mb-10 text-center">
                Pilih Service Display
            </h1>

            <div className="grid grid-cols-2 gap-6">
                {services.map(service => (
                    <button
                        key={service.id}
                        onClick={() => router.visit(`/display/${service.id}`)}
                        className="bg-green-600 p-6 rounded text-2xl"
                    >
                        {service.name}
                    </button>
                ))}
            </div>
        </div>
    );
}