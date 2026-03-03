import { router } from '@inertiajs/react';

export default function SelectService({ services }) {

    const selectService = (service) => {
        router.visit(`/admin/${service.id}`);
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">
                Pilih Service Antrian
            </h1>

            {services.length === 0 && (
                <div className="text-gray-500">
                    Tidak ada service tersedia
                </div>
            )}

            <div className="grid grid-cols-2 gap-4">
                {services.map(service => (
                    <button
                        key={service.id}
                        onClick={() => selectService(service)}
                        className="bg-blue-600 text-white p-4 rounded hover:bg-blue-700"
                    >
                        {service.name}
                    </button>
                ))}
            </div>
        </div>
    );
}