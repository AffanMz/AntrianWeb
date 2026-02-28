import { Link, usePage, router } from "@inertiajs/react"
import CommandPalette from "../Components/SourceCut"
import { initFlowbite } from 'flowbite';
import { useEffect, useRef, useState } from "react";


const sections = [
    { id: "intro", title: "Introduction" },
    { id: "instal", title: "Installation" },
];


export default function Layout({children, title}) {
    const [activeId, setActiveId] = useState("");
    const observer = useRef(null);
    const { url } = usePage();
    const { props } = usePage();

    const user = props.auth?.user;
    
    const menu = [
        { 
            href: '/beranda', 
            label: 'Beranda', 
            icon: 
            <svg className="w-6 h-6 mb-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z"/>
            </svg> 
        },
        { 
            href: '/pelanggan', 
            label: 'Pelanggan', 
            icon: 
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 mb-0.5" viewBox="0 -960 960 960" fill="currentColor">
                <path d="M40-160v-160q0-34 23.5-57t56.5-23h131q20 0 38 10t29 27q29 39 71.5 61t90.5 22q49 0 91.5-22t70.5-61q13-17 30.5-27t36.5-10h131q34 0 57 23t23 57v160H640v-91q-35 25-75.5 38T480-200q-43 0-84-13.5T320-252v92H40Zm440-160q-38 0-72-17.5T351-386q-17-25-42.5-39.5T253-440q22-37 93-58.5T480-520q63 0 134 21.5t93 58.5q-29 0-55 14.5T609-386q-22 32-56 49t-73 17ZM160-440q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T280-560q0 50-34.5 85T160-440Zm640 0q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T920-560q0 50-34.5 85T800-440ZM480-560q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T600-680q0 50-34.5 85T480-560Z"/>
            </svg>
        },
        { 
            href: '/order', 
            label: 'Order', 
            icon: 
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 mb-0.5" viewBox="0 -960 960 960" fill="currentColor">
                <path d="M320-280q17 0 28.5-11.5T360-320q0-17-11.5-28.5T320-360q-17 0-28.5 11.5T280-320q0 17 11.5 28.5T320-280Zm0-160q17 0 28.5-11.5T360-480q0-17-11.5-28.5T320-520q-17 0-28.5 11.5T280-480q0 17 11.5 28.5T320-440Zm0-160q17 0 28.5-11.5T360-640q0-17-11.5-28.5T320-680q-17 0-28.5 11.5T280-640q0 17 11.5 28.5T320-600Zm120 320h240v-80H440v80Zm0-160h240v-80H440v80Zm0-160h240v-80H440v80ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z"/>
            </svg>
        },
        { 
            href: '/barang', 
            label: 'Barang', 
            icon: 
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 mb-0.5" viewBox="0 -960 960 960" fill="currentColor">
                <path d="M440-183v-274L200-596v274l240 139Zm80 0 240-139v-274L520-457v274Zm-80 92L160-252q-19-11-29.5-29T120-321v-318q0-22 10.5-40t29.5-29l280-161q19-11 40-11t40 11l280 161q19 11 29.5 29t10.5 40v318q0 22-10.5 40T800-252L520-91q-19 11-40 11t-40-11Zm200-528 77-44-237-137-78 45 238 136Zm-160 93 78-45-237-137-78 45 237 137Z"/>
            </svg>
        },
        { 
            href: '/profile', 
            label: 'Profile', 
            icon: 
            <svg className="w-6 h-6 mb-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z"/>
            </svg>
        },
    ];

    useEffect(() => {

        initFlowbite();

        const options = {
        root: null,
        rootMargin: "0px 0px -50% 0px", // bagian tengah bawah viewport
        threshold: 0.1,
        };

        observer.current = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            }
        });
        }, options);

        const sectionElements = document.querySelectorAll("section");
        sectionElements.forEach((el) => observer.current.observe(el));

        return () => {
            sectionElements.forEach((el) => observer.current.unobserve(el));        
        };

    }, []);

    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };
    
    return (
        <>
            {user != null && (
                <header className="flex flex-col w-full px-3 pt-3">
                    <h2 className=" text-xl font-extrabold text-[#333333]">{title}</h2>
                </header>
            )}

            <main className="flex flex-col w-full gap-2 pb-[4rem]">
                {children}
            </main>
            
            {user != null && (
                <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-white border-t border-gray-200">
                    <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
                        {menu.map((item) => {
                            const active = url === item.href; // cek apakah link aktif
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`inline-flex flex-col items-center justify-center px-5 group ${
                                        active ? 'text-blue-600 bg-gray-200' : 'text-gray-500 hover:text-blue-600 hover:bg-gray-200'
                                    }`}
                                >
                                    {item.icon}
    
                                    <span
                                        className={`text-xs font-bold ${
                                            active ? 'text-blue-600' : 'text-gray-500 group-hover:text-blue-600'
                                        }`}
                                    >
                                        {item.label}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}

        </>
    )
    
}