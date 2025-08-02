import { Link } from "@inertiajs/react"
import CommandPalette from "../Components/SourceCut"
import { useEffect, useRef, useState } from "react";

const sections = [
    { id: "intro", title: "Introduction" },
    { id: "instal", title: "Installation" },
];


export default function Layout({children}) {
    const [activeId, setActiveId] = useState("");
    const observer = useRef(null);


    useEffect(() => {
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
            <CommandPalette />
            <header className="fixed w-full z-10 top-0 start-0">
                <nav className="w-full px-[4rem] py-[2rem] flex flex-row justify-between items-center bg-gradient-to-br from-red-600 to-orange-300" >
                    <Link href={'/'}>
                        <h1 className="text-4xl italic font-bold text-gray-50">
                            Yourapi
                        </h1>
                    </Link>
                    <div className="flex flex-row items-center gap-[2rem]">
                        <form class="flex items-center w-fit">   
                            <label for="voice-search" class="sr-only">Search</label>
                            <div class="relative w-full">
                                <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="text-orange-600" height="22px" viewBox="0 -960 960 960" width="22px" fill="currentColor"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>
                                </div>
                                <input type="text" id="voice-search" class="bg-orange-50 border border-orange-300 placeholder:text-orange-500 text-gray-900 text-sm rounded-lg block w-full ps-10 p-2.5" placeholder="Search " required />
                                <div class="absolute inset-y-0 end-0 flex items-center pe-3 gap-1">
                                    <kdb className="bg-orange-100 px-1 text-[12px] shadow-sm rounded text-orange-600 h-fit italic">CTRL</kdb>
                                    <kdb className="bg-orange-100 px-1 text-[12px] shadow-sm rounded text-orange-600 h-fit italic">K</kdb>
                                </div>
                            </div>
                        </form>
                        <ul className="flex flex-row gap-1 items-center">
                            <li className="p-2 text-gray-50 hover:text-red-500 hover:bg-gray-50 transition-all duration-100 ease-in-out rounded-full">
                                <svg class="w-7 h-7" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 24 24">
                                <path fill-rule="evenodd" d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z" clip-rule="evenodd"/>
                                </svg>

                            </li>
                            <li className="p-2 text-gray-50 hover:text-red-500 hover:bg-gray-50 transition-all duration-100 ease-in-out rounded-full">
                                <svg class="w-7 h-7" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" viewBox="0 0 24 24">
                                <path fill="currentColor" fill-rule="evenodd" d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z" clip-rule="evenodd"/>
                                </svg>

                            </li>
                            <li className="p-2 text-gray-50 hover:text-red-500 hover:bg-gray-50 transition-all duration-100 ease-in-out rounded-full">
                                <svg class="w-7 h-7" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 24 24">
                                <path fill-rule="evenodd" d="M22 5.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.343 8.343 0 0 1-2.605.981A4.13 4.13 0 0 0 15.85 4a4.068 4.068 0 0 0-4.1 4.038c0 .31.035.618.105.919A11.705 11.705 0 0 1 3.4 4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 6.1 13.635a4.192 4.192 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 2 18.184 11.732 11.732 0 0 0 8.291 20 11.502 11.502 0 0 0 19.964 8.5c0-.177 0-.349-.012-.523A8.143 8.143 0 0 0 22 5.892Z" clip-rule="evenodd"/>
                                </svg>
                            </li>
                        </ul>
                    </div>
                </nav>
            </header>

            <main className="fixed flex flex-row pt-[6.5rem] h-full">

                <aside className="w-[20%] hidden md:flex md:flex-col px-[2rem] py-[1.5rem] overflow-y-auto h-full border-e-[1px] border-e-orange-100">
                    <ul className="break-list">
                        <li className="head-list">Get Started</li>
                        <li className="item-list">
                            <Link>Introduction</Link>
                        </li>
                    </ul>
                    <ul className="break-list">
                        <li className="head-list">Authentication</li>
                        <li className="item-list">
                            <Link>API Application</Link>
                        </li>
                        <li className="item-list">
                            <Link>Generate Token</Link>
                        </li>
                    </ul>
                    <ul className="break-list">
                        <li className="head-list">Categori</li>

                        <li className="item-list">
                            <Link>General Data</Link>
                        </li>
                        <li className="item-list">
                            <Link>Open Data</Link>
                        </li>
                        <li className="item-list">
                            <Link>Finance</Link>
                        </li>
                        <li className="item-list">
                            <Link>Social</Link>
                        </li>
                        <li className="item-list">
                            <Link>Sport</Link>
                        </li>
                        <li className="item-list">
                            <Link>Goverment</Link>
                        </li>
                        <li className="item-list">
                            <Link>Film</Link>
                        </li>
                        <li className="item-list">
                            <Link>Games</Link>
                        </li>
                    </ul>
                </aside>


                <section className="w-[60%] px-[5rem] py-[4rem] overflow-y-auto h-full">
                    {children}
                </section>


                <aside className="w-[20%] border-s-[1px] px-[2rem] py-[1.5rem] overflow-y-auto h-full  border-s-orange-100">
                    <ul className="break-list">
                        <li className="head-list text-right">On this page</li>
                        <li>
                            {sections.map((sec) => (
                                <button
                                key={sec.id}
                                onClick={() => scrollToSection(sec.id)}
                                className={`block text-right w-full px-2 py-1 rounded transition ${
                                    activeId === sec.id
                                    ? "right-list-active"
                                    : "right-list"
                                }`}
                                >
                                {sec.title}
                                </button>
                            ))}
                        </li>
                    </ul>
                </aside>
            </main>
            <footer>
                
            </footer>
        </>
    )
    
}