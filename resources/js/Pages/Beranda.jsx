import Layout from "../Layouts/Layout"
import { useEffect, useState, useRef } from "react";
import { usePage } from "@inertiajs/react"
import axios from "axios";

const sections = [
    { id: "intro", title: "Introduction" },
    { id: "instal", title: "Installation" },
];

    
function Beranda({ title }) {
    
     const fetchKategori = async () => {
        try {
            const res = await axios.get("/get-kategori");
            setKategori(res.data);
        } catch (err) {
            console.error("Gagal mengambil kategori:", err);
        }
    };

    const fetchData = async () => {
        try {
        const res = await axios.get("/orders", {
            params: { tgl_awal: tglAwal, tgl_akhir: tglAkhir, kode_kategori: selectedKode }
        });
        setOrders(res.data.orders);
        setSummary(res.data.summary);
        } catch (err) {
        console.error("Gagal load data:", err);
        }
    };

    const toggleDropdown = () => {
        if (!open) {
        fetchKategori(); // ambil data hanya saat dibuka
        }
        setOpen(!open);
    };

    const pilihKategori = (nama, kode) => {
        setSelected(nama);
        setKodeSelected(kode);
        fetchData();
        setOpen(false); // tutup dropdown
    };

    const setTglAwalJs = (tanggal) => {
        setTglAwal(tanggal);
        fetchData();
    };

    const setTglAkhirJs = (tanggal) => {
        setTglAkhir(tanggal);
        fetchData();
    };

    const [open, setOpen] = useState(false);
    const [kategori, setKategori] = useState([]);
    const [selected, setSelected] = useState("Semua Kategori");
    const [selectedKode, setKodeSelected] = useState("");
    const dropdownRef = useRef(null);
    const { props } = usePage();
    const user = props.auth?.user;
    const [orders, setOrders] = useState([]);
    const [summary, setSummary] = useState({ dpp: 0, ppn: 0, total: 0 });
    
    const toLocalDate = (d) => {
        return d.toLocaleDateString("en-CA"); // hasil: YYYY-MM-DD sesuai zona user
    };

    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

    const [tglAwal, setTglAwal] = useState(() => toLocalDate(firstDay)); // 1 bulan ini (lokal user)
    const [tglAkhir, setTglAkhir] = useState(() => toLocalDate(today));  // hari ini (lokal user)
    


    useEffect(() => {
        fetchData();
        initFlowbite();
        
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        
        
        document.addEventListener("mousedown", handleClickOutside);
        return () => { document.removeEventListener("mousedown", handleClickOutside); };
        
        
    }, [tglAwal, tglAkhir, selected]);

    useEffect(() => {
        if (orders.length > 0) {
            initFlowbite();
        }
    }, [orders]);
    
    return (
    <>        
        <div className="flex w-full  px-3  gap-2">
            <h2 className=" text-xl max-w-[60%] truncate font-extrabold text-[#3090FF]">{user.nama_sales}</h2>
            <h2 className=" text-xl font-extrabold text-[#3090FF]"> - {user.kode_sales}</h2>
        </div>
        <div className="flex w-full flex-row  px-3  gap-2">
            <div className="w-[84%]">
                <div id="date-range-picker" date-rangepicker className="flex items-center">
                    <div className="relative w-full">
                        <input id="datepicker-range-start" onChange={(e) => setTglAwalJs(e.target.value)} value={tglAwal} name="start" type="date" className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 block w-full px-2.5 py-3"/>
                    </div>
                    <span className="mx-2 text-[#3090FF] italic font-bold">sd</span>
                    <div className="relative w-full">
                        <input id="datepicker-range-end" onChange={(e) => setTglAkhirJs(e.target.value)} value={tglAkhir} name="end"  type="date" className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 block w-full px-2.5 py-3"/>
                    </div>
                </div>
            </div>
            <div className="w-[16%]">
                <button type="button" className="bg-[#3090FF] rounded-sm cursor-pointer hover:bg-blue-600 w-full h-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M480-160q-134 0-227-93t-93-227q0-134 93-227t227-93q69 0 132 28.5T720-690v-110h80v280H520v-80h168q-32-56-87.5-88T480-720q-100 0-170 70t-70 170q0 100 70 170t170 70q77 0 139-44t87-116h84q-28 106-114 173t-196 67Z"/></svg>
                </button>
            </div>
        </div>

        <div className="flex w-full flex-col px-3 gap-2">
            <div className="relative w-full" ref={dropdownRef}>
                {/* Tombol utama */}
                <button
                    id="dropdownSearchButton"
                    onClick={toggleDropdown}
                    className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 w-full px-2.5 py-3 inline-flex items-center justify-between"
                    type="button"
                >
                    {selected}
                    <svg
                    className="w-2.5 h-2.5 ms-3"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 10 6"
                    >
                    <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="m1 1 4 4 4-4"
                    />
                    </svg>
                </button>

                {/* Dropdown */}
                {open && (
                    <div
                    id="dropdownSearch"
                    className="absolute z-10 bg-white rounded-lg shadow-sm w-full mt-1"
                    >
                    <div className="p-3">
                        <input
                        type="text"
                        id="input-group-search"
                        placeholder="Cari kategori..."
                        className="block w-full p-2 ps-3 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <ul className="h-48 px-3 pb-3 overflow-y-auto text-sm text-gray-700">
                        {kategori.map((item) => (
                        <li key={item.id}>
                            <button
                            onClick={() => pilihKategori(item.nama_kategori, item.kode_kategori)}
                            className={`w-full text-left py-2 px-2 rounded-sm hover:bg-gray-100 ${
                                selected === item.nama_kategori
                                ? "text-blue-500 font-semibold"
                                : ""
                            }`}
                            >
                            {item.nama_kategori}
                            </button>
                        </li>
                        ))}
                    </ul>
                    </div>
                )}
            </div>

            {user.kode_sales == "ADM001" && (
                <div className="w-full">
                    <button id="dropdownSearchSalesButton" data-dropdown-toggle="dropdownSearchSales" data-dropdown-placement="bottom" className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 w-full px-2.5 py-3 inline-flex items-center justify-between" type="button">
                        Pilih Salesman
                        <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
                        </svg>
                    </button>
                </div>
            )}
        </div>
        
        <div className="flex w-full flex-col">
            <div className="flex w-full flex-row gap-3 border-t-2 border-t-gray-400 px-3 py-4 mt-1 bg-gray-100">
                <div className="w-1/3">
                    <h3 className="italic font-bold text-sm">DPP :</h3>
                    <h2 className="font-bold text-sm">Rp. {summary.dpp.toLocaleString()}</h2>
                </div>
                <div className="w-1/3">
                    <h3 className="italic font-bold text-sm">PPN :</h3>
                    <h2 className="font-bold text-sm">Rp. {summary.ppn.toLocaleString()}</h2>
                </div>
                <div className="w-1/3">
                    <h3 className="italic font-bold text-sm text-[#3090FF]">Total Rp:</h3>
                    <h2 className="font-bold text-sm text-[#3090FF]">Rp. {summary.total.toLocaleString()}</h2>
                    </div>
            </div>       

            <div id="accordion-arrow-icon" className="" data-accordion="open">
            {
                orders.map((data) => (
                    <>
                        <h2 id={`#accordion-arrow-icon-heading-${data.no_order}`}>
                            <button type="button" className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border border-gray-200 hover:bg-gray-100" data-accordion-target={`#accordion-arrow-icon-body-${data.no_order}`} aria-expanded="false" aria-controls={`accordion-arrow-icon-body-${data.no_order}`}>
                                <div className="flex w-full flex-col gap-2 px-3 py-3">
                                    <div className="w-full">
                                        <h3 className="italic font-bold text-sm text-[#3090FF]">
                                            {data.no_order} 
                                            <span className="ms-3">
                                                {data.tgl_order}
                                            </span>
                                        </h3>
                                        <h3 className="font-bold text-base text-gray-900 -mt-1.5">{data.pelanggan.nama_toko}</h3>
                                    </div>

                                    <div className="flex flex-row bg-[#1AC94E] p-2 rounded-sm" >
                                        <div className="w-[10%] flex items-center justify-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M480-80q-106 0-173-33.5T240-200q0-24 14.5-44.5T295-280l63 59q-9 4-19.5 9T322-200q13 16 60 28t98 12q51 0 98.5-12t60.5-28q-7-8-18-13t-21-9l62-60q28 16 43 36.5t15 45.5q0 53-67 86.5T480-80Zm1-220q99-73 149-146.5T680-594q0-102-65-154t-135-52q-70 0-135 52t-65 154q0 67 49 139.5T481-300Zm-1 100Q339-304 269.5-402T200-594q0-71 25.5-124.5T291-808q40-36 90-54t99-18q49 0 99 18t90 54q40 36 65.5 89.5T760-594q0 94-69.5 192T480-200Zm0-320q33 0 56.5-23.5T560-600q0-33-23.5-56.5T480-680q-33 0-56.5 23.5T400-600q0 33 23.5 56.5T480-520Zm0-80Z"/></svg>
                                        </div>
                                        <div className="w-[90%] flex items-center ps-2">
                                            <h3 className="font-bold text-xs text-white">Jl. Kesinambungan Data dan Hidup Bersama</h3>
                                        </div>
                                    </div>
                                    <div className="flex flex-row gap-2 bg-blue-100 rounded-sm p-2">
                                        <div className="w-[35%] text-gray-600">
                                            <h3 className="italic font-bold text-xs">DPP :</h3>
                                            <h2 className="font-bold text-xs">{data.total_dpp.toLocaleString()}</h2>
                                        </div>
                                        <div className="w-[35%] text-gray-600">
                                            <h3 className="italic font-bold text-xs">PPN :</h3>
                                            <h2 className="font-bold text-xs">{data.total_ppn.toLocaleString()}</h2>
                                        </div>
                                        <div className="w-[35%]">
                                            <h3 className="italic font-bold text-xs text-[#3090FF]">Total Rp:</h3>
                                            <h2 className="font-bold text-xs text-[#3090FF]">{data.total_netto.toLocaleString()}</h2>
                                        </div>
                                        <div className="w-[10%] flex justify-center items-center">
                                            {
                                                data.details.length >= 1 ?
                                                    <div className="p-1.5 pt-2 rounded-full text-gray-600">
                                                        <svg data-accordion-icon className="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                                                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5"/>
                                                        </svg>
                                                    </div>
                                                    :
                                                    null
                                            }
                                        </div>
                                    </div>
                                </div>
                            </button>
                        </h2>

                        {
                            data.details.length >= 1 ? 
                                <div id={`accordion-arrow-icon-body-${data.no_order}`} className="hidden" aria-labelledby={`accordion-arrow-icon-heading-${data.no_order}`}>
                                    <div className="p-2 px-3 border flex flex-col gap-2 border-t-0 border-gray-200 dark:border-gray-700">
                                        {
                                            data.details.map((detail) => (
                                                <div className="flex flex-row  border-s-[#3090FF] border-s-2 px-2 py-1.5 bg-[#3090FF20]" >
                                                    <div className="w-[80%] flex flex-col items-start ps-1 gap-1">
                                                        <h3 className="font-bold italic text-sm text-gray-600">{detail.barang.nama_barang}</h3>
                                                        <div className="w-full flex flex-row">
                                                            <h3 className="italic text-xs w-2/12">{detail.jumlah.toLocaleString()}</h3>
                                                            <h3 className="italic text-xs w-2/12">X</h3>
                                                            <h3 className="italic text-xs w-8/12">{detail.harga.toLocaleString()}</h3>
                                                        </div>
                                                    </div>
                                                    <div className="w-1/2 flex flex-col items-end justify-center ">
                                                        <h3 className="font-bold text-[#3090FF] text-sm" >Rp. {detail.total.toLocaleString()}</h3>
                                                    </div>
                                                </div>
                                            ))
                                        }
                                    </div>
                                </div>

                                :

                                null
                        }

                    </>
                ))
            }
            </div>
        </div>

        <div id="dropdownSearchSales" className="z-10 hidden bg-white rounded-lg shadow-sm w-60 dark:bg-gray-700">
            <div className="p-3">
            <label for="input-group-search" className="sr-only">Search</label>
            <div className="relative">
                <div className="absolute inset-y-0 rtl:inset-r-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                </svg>
                </div>
                <input type="text" id="input-group-search" className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search user"/>
            </div>
            </div>
            <ul className="h-48 px-3 pb-3 overflow-y-auto text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownSearchButton">
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-11" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-11" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Bonnie Green</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                    <input checked id="checkbox-item-12" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                    <label for="checkbox-item-12" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Jese Leos</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-13" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-13" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Michael Gough</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-14" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-14" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Robert Wall</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-15" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-15" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Joseph Mcfall</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-16" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-16" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Leslie Livingston</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-17" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-17" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Roberta Casas</label>
                </div>
            </li>
            </ul>
            <a href="#" className="flex items-center p-3 text-sm font-medium text-red-600 border-t border-gray-200 rounded-b-lg bg-gray-50 dark:border-gray-600 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-red-500 hover:underline"></a>
        </div>
    </>
    )
}

Beranda.layout = page => <Layout children={page} title="Selamat Datang," />

export default Beranda 