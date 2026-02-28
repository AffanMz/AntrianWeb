import Layout from "../Layouts/Layout"
import { useEffect, useState, useRef } from "react";
import { usePage } from "@inertiajs/react"
import axios from "axios";

const sections = [
    { id: "intro", title: "Introduction" },
    { id: "instal", title: "Installation" },
];

    
function Beranda({ title }) {
    
    const fetchData = async (pageParam = page) => {

        try {

            const res = await axios.get("/show-income", {
                params: { awalTanggal: tglAwal, sampaiTanggal: tglAkhir}
            });

            const newData = res.data;
            setOrders(newData);

        } 
        catch (err) {
            console.error("Gagal load data:", err);
        }
    };

    const fetchDataRekap = async () => {
        try {

        const res = await axios.get("/show-salesrekap", {
            params: { awalTanggal: tglAwal, sampaiTanggal: tglAkhir}
        });

        setSales(res.data.sales);

        setsalesRekap(res.data.rekap);

        } catch (err) {

        console.error("Gagal load data:", err);
        }
    };

    const fetchDetilNota = async (no_nota) => {
        try {
        const selectedCus = orders.find((item) => item.no_nota === no_nota);
        const res = await axios.get("/show-detilnota", {
            params: { noNota : no_nota}
        });

        setSelectNota(selectedCus);
        setDetilNota(res.data);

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

    // const setTglAwalJs = (tanggal) => {
    //     setTglAwal(tanggal);
    //     fetchData();
    // };

    // const setTglAkhirJs = (tanggal) => {
    //     setTglAkhir(tanggal);
    //     fetchData();
    // };

    const [open, setOpen] = useState(false);
    const [displayView, setdisplayView] = useState(true);
    const [kategori, setKategori] = useState([]);
    const [salesRekap, setsalesRekap] = useState([]);
    const [sales, setSales] = useState([]);
    const [detilNota, setDetilNota] = useState([]);
    const [selectNota, setSelectNota] = useState([]);
    const [selected, setSelected] = useState("Semua Kategori");
    const [selectedKode, setKodeSelected] = useState("");
    const dropdownRef = useRef(null);
    const { props } = usePage();
    const user = props.auth?.user;
    const [orders, setOrders] = useState([]);
    const [summary, setSummary] = useState({ dpp: 0, ppn: 0, total: 0 });


    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [LoadingMengetik, setLoadingMengetik] = useState(false);
    const [loading, setLoading] = useState(false);
    
    const toLocalDate = (d) => {
        return d.toLocaleDateString("en-CA"); // hasil: YYYY-MM-DD sesuai zona user
    };

    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

    const [tglAwal, setTglAwal] = useState(() => toLocalDate(firstDay)); // 1 bulan ini (lokal user)
    const [tglAkhir, setTglAkhir] = useState(() => toLocalDate(today));  // hari ini (lokal user)
    


    useEffect(() => {
        fetchData();
        fetchDataRekap();
        initFlowbite();
        
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        
        
        document.addEventListener("mousedown", handleClickOutside);
        return () => { document.removeEventListener("mousedown", handleClickOutside); };
        
        
    }, [tglAwal, tglAkhir, selected]);

    const generateRandomId = (length = 6) => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    };

    useEffect(() => {
        if (orders.length > 0) {
            initFlowbite();
        }
    }, [orders]);
    
    return (
    <>        
        <div className="flex w-full  px-3  gap-2">
            <h2 className=" text-xl max-w-[60%] truncate font-extrabold text-[#3090FF]">{sales?.NM_SALES}</h2>
            <h2 className=" text-xl font-extrabold text-[#3090FF]"> - {sales?.ID_SALES}</h2>
        </div>
        <div className="flex w-full flex-row  px-3  gap-2">
            <div className="w-[84%]">
                <div id="date-range-picker" className="flex items-center">
                    <div className="relative w-full">
                        <input id="datepicker-range-start" onChange={(e) => setTglAwal(e.target.value)} value={tglAwal} name="start" type="date" className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 block w-full px-2.5 py-3"/>
                    </div>
                    <span className="mx-2 text-[#3090FF] italic font-bold">sd</span>
                    <div className="relative w-full">
                        <input id="datepicker-range-end" onChange={(e) => setTglAkhir(e.target.value)} value={tglAkhir} name="end"  type="date" className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 block w-full px-2.5 py-3"/>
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
            {sales?.ID_SALES == "ADM001" && (
                <div className="w-full">
                    <button id="dropdownSearchSalesButton" data-dropdown-toggle="dropdownSearchSales" data-dropdown-placement="bottom" className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 w-full px-2.5 py-3 inline-flex items-center justify-between" type="button">
                        Pilih Salesman
                        <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/>
                        </svg>
                    </button>
                </div>
            )}
        </div>
        
        <div className="flex w-full flex-col">
            <div className="flex w-full flex-row gap-3 border-t-2 border-t-gray-400 px-3 py-4 mt-1 bg-gray-100">
                <div className="w-1/3">
                    <h3 className="italic font-bold text-sm">Jual :</h3>
                    <h2 className="font-bold text-xs">Rp. {Number(salesRekap[0]?.jual ?? 0).toLocaleString()}</h2>
                </div>
                <div className="w-1/3">
                    <h3 className="italic font-bold text-sm">Retur :</h3>
                    <h2 className="font-bold text-xs">Rp. {Number(salesRekap[0]?.retur ?? 0).toLocaleString()}</h2>
                </div>
                <div className="w-1/3">
                    <h3 className="italic font-bold text-sm text-[#3090FF]">Total Rp:</h3>
                    <h2 className="font-bold text-xs text-[#3090FF]">Rp. {Number(salesRekap[0]?.total ?? 0).toLocaleString()}</h2>
                    </div>
            </div>       

            <div id="accordion-arrow-icon" className="" data-accordion="open">
                {
                    orders.map(data => {
                        const safeId = /^[a-zA-Z0-9]+$/.test(data.no_nota) ? data.no_nota : generateRandomId(6);                            
                        return (
                            <>
                                <div id={`accordion-arrow-icon-heading-${safeId}`}>
                                    <div className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border border-gray-200 hover:bg-gray-100">
                                        <div className="flex w-full flex-col gap-2 px-3 py-2">
                                            <div className="w-full">
                                                <h3 className="italic font-bold text-sm text-[#3090FF]">
                                                    {data.no_nota} 
                                                    <span className="ms-3">
                                                        {new Date(data.tgl_nota).toLocaleDateString("id-ID")}
                                                    </span>
                                                </h3>
                                                <h3 className="font-bold text-base text-gray-900 -mt-0.5">{data.nm_cust} - {data.id_cust}</h3>
                                            </div>

                                            <div className="flex flex-row bg-[#1AC94E] p-2 rounded-sm" >
                                                <div className="w-[10%] flex items-center justify-center">
                                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M480-80q-106 0-173-33.5T240-200q0-24 14.5-44.5T295-280l63 59q-9 4-19.5 9T322-200q13 16 60 28t98 12q51 0 98.5-12t60.5-28q-7-8-18-13t-21-9l62-60q28 16 43 36.5t15 45.5q0 53-67 86.5T480-80Zm1-220q99-73 149-146.5T680-594q0-102-65-154t-135-52q-70 0-135 52t-65 154q0 67 49 139.5T481-300Zm-1 100Q339-304 269.5-402T200-594q0-71 25.5-124.5T291-808q40-36 90-54t99-18q49 0 99 18t90 54q40 36 65.5 89.5T760-594q0 94-69.5 192T480-200Zm0-320q33 0 56.5-23.5T560-600q0-33-23.5-56.5T480-680q-33 0-56.5 23.5T400-600q0 33 23.5 56.5T480-520Zm0-80Z"/></svg>
                                                </div>
                                                <div className="w-[90%] flex items-center ps-2">
                                                    <h3 className="font-bold text-xs text-white">{data.alamat}</h3>
                                                </div>
                                            </div>

                                            <div className="flex flex-row gap-2 bg-blue-100 rounded-sm p-2">
                                                <div className="w-[35%] text-gray-600">
                                                    <h3 className="italic font-bold text-xs">DPP :</h3>
                                                    <h2 className="font-bold text-xs">{Number (data.totdpp).toLocaleString()}</h2>
                                                </div>
                                                <div className="w-[35%] text-gray-600">
                                                    <h3 className="italic font-bold text-xs">PPN :</h3>
                                                    <h2 className="font-bold text-xs">{Number (data.totppn).toLocaleString()}</h2>
                                                </div>
                                                <div className="w-[35%]">
                                                    <h3 className="italic font-bold text-xs text-[#3090FF]">Total Rp:</h3>
                                                    <h2 className="font-bold text-xs text-[#3090FF]">{Number (data.total).toLocaleString()}</h2>
                                                </div>
                                                <div className="w-[10%] flex justify-center items-center">
                                                    {/* {
                                                        data.details.length >= 1 ?
                                                            <div className="p-1.5 pt-2 rounded-full text-gray-600">
                                                                <svg data-accordion-icon className="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                                                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5 5 1 1 5"/>
                                                                </svg>
                                                            </div>
                                                            :
                                                            null
                                                    } */}
                                                </div>
                                            </div>

                                            <div className="w-full h-auto" onClick={() => fetchDetilNota(data.no_nota)}>
                                                <button type="button" data-modal-target="static-modal" data-modal-toggle="static-modal"
                                                className="flex w-full cursor-pointer hover:bg-purple-300 flex-row items-center justify-center bg-purple-200 rounded-sm p-2 font-bold text-sm">
                                                    Tampil Detil
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    )
                }
            </div>
        </div>

        <div id="dropdownSearchSales" className="z-10 hidden bg-white rounded-lg shadow-sm w-60 dark:bg-gray-700">
            <div className="p-3">
            <label htmlFor="input-group-search" className="sr-only">Search</label>
            <div className="relative">
                <div className="absolute inset-y-0 rtl:inset-r-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                </svg>
                </div>
                <input type="text" id="input-group-search" className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search user"/>
            </div>
            </div>
            <ul className="h-48 px-3 pb-3 overflow-y-auto text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownSearchButton">
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-11" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label htmlFor="checkbox-item-11" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Bonnie Green</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                    <input checked id="checkbox-item-12" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                    <label htmlFor="checkbox-item-12" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Jese Leos</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-13" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label htmlFor="checkbox-item-13" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Michael Gough</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-14" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label htmlFor="checkbox-item-14" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Robert Wall</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-15" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label htmlFor="checkbox-item-15" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Joseph Mcfall</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-16" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label htmlFor="checkbox-item-16" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Leslie Livingston</label>
                </div>
            </li>
            <li>
                <div className="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-17" type="checkbox" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label htmlFor="checkbox-item-17" className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Roberta Casas</label>
                </div>
            </li>
            </ul>
            <a href="#" className="flex items-center p-3 text-sm font-medium text-red-600 border-t border-gray-200 rounded-b-lg bg-gray-50 dark:border-gray-600 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-red-500 hover:underline"></a>
        </div>
        

        <div id="static-modal" data-modal-backdrop="static" tabIndex="-1" aria-hidden="true" className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[80] justify-center items-center w-full md:inset-0 h-full bg-[#59595995]">
            <div className="relative p-0 w-full md:w-[30rem] lg:w-[32rem] lg:py-10 md:py-5 h-full max-h-screen">
                <div className="relative h-full bg-white flex flex-col shadow-sm">
                    { displayView &&
                        <>
                            <div className="flex gap-4 items-center justify-start p-4 md:p-5 border-b rounded-t bg-green-500 border-gray-200">
                                <svg xmlns="http://www.w3.org/2000/svg" className="text-xl w-[25px] h-[25px] text-white" viewBox="0 -960 960 960" fill="currentColor">
                                    <path d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/>
                                </svg>
                                <h3 className="text-xl font-bold text-white">
                                    {selectNota.no_nota}
                                </h3>
                            </div>
                        </>
                    }

                    <div className="space-y-1 h-full overflow-y-auto relative flex flex-col">
                         <div className="w-full py-2 h-full overflow-y-auto">
                            {
                                detilNota.map((detail) => (
                                    <div className="flex flex-row px-5 h-fit bg-white py-2 border-b-2 border-gray-300 items-center  hover:bg-gray-100 justify-between" >
                                        <div className="w-full flex flex-col items-start justify-center gap-0.5">
                                            <h3 className="font-bold italic text-base text-gray-600">
                                                {detail.nama_brg} - {detail.kode}
                                            </h3>
                                            <div className="flex flex-row w-full gap-2">
                                                <h3 className="font-bold text-sm w-full text-gray-600">
                                                    {Number (detail.qty).toLocaleString()} {detail.sat}

                                                    <span className="px-2">X</span>

                                                    Rp. {Number (detail.harga).toLocaleString()} 

                                                    <span className="px-2">=</span>

                                                    <span className="text-blue-600">
                                                        Rp. {Number (detail.jumlah).toLocaleString()}
                                                    </span>
                                                </h3>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            }
                            { !(detilNota.length > 0) && 
                                <div className="text-center mt-4 mb-5">
                                    <p>🔄 Memuat data...</p>
                                </div>
                            }
                        </div>

                        <div className="w-full bg-blue-200 p-2 sticky bottom-0">
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-row">
                                    {/* <div className=" w-1/3">
                                        <h4 className=" text-xs font-semibold truncate leading-relaxed text-gray-800">
                                            DPP = Rp. {Number (selectNota.totdpp).toLocaleString()}
                                        </h4>
                                    </div> */}
                                    {/* <div className="w-1/2">
                                        <h4 className=" text-xs font-semibold truncate leading-relaxed text-gray-800">
                                            PPN : Rp. {Number (selectNota.totppn).toLocaleString()}
                                        </h4>
                                    </div> */}
                                    <div className="w-1/2">
                                        <h4 className=" text-sm font-semibold truncate leading-relaxed text-blue-600">
                                            Total Nota
                                        </h4>
                                    </div>
                                    <div className="w-1/2">
                                        <h4 className=" text-sm font-semibold truncate leading-relaxed text-blue-600">
                                            Rp. {Number (selectNota?.total ?? 0).toLocaleString()}
                                        </h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center h-[3rem] border-gray-200 rounded-b dark:border-gray-600">
                        {displayView && 
                            <>
                                <button data-modal-hide="static-modal" type="button" className="w-full h-full text-sm font-medium text-white focus:outline-none bg-red-600 hover:bg-red-700 hover:text-white focus:z-10 focus:ring-4 focus:ring-gray-100" onClick={() => setDetilNota([])}>Tutup</button>
                            </>
                        }
                    </div>
                </div>
            </div>
        </div>
    </>
    )
}

Beranda.layout = page => <Layout children={page} title="Selamat Datang," />

export default Beranda 