import { useEffect, useRef, useState } from 'react';

export default function CommandPalette() {
const [isOpen, setIsOpen] = useState(false);
const modalRef = useRef(null);

// Handle Ctrl+K or Cmd+K
useEffect(() => { const handleKey = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
    }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
}, []);

// Handle click outside modal
useEffect(() => {
    const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
        setIsOpen(false);
    }
    };

    if (isOpen) {
    document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
    document.removeEventListener('mousedown', handleClickOutside);
    };
    
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
        <div
            ref={modalRef}
            className="bg-white p-4 rounded-xl w-full max-w-md shadow-lg"
        >
            <input
            type="text"
            placeholder="Cari perintah..."
            className="w-full border border-gray-300 p-2 rounded"
            autoFocus
            />
        </div>
        </div>
    );
}