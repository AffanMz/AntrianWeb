import { Link } from "@inertiajs/react";
import CodeBlock from "../Components/CodeBlocks"
import Layout from "../Layouts/Layout"
import { useEffect, useRef, useState } from "react";


function Barang({ nama }) {

    const fetchData = async (value = search, kategoriKey = selectedKode , statusKey = selectedStatus, pageParam = page) => {
        if (loading) return;
        console.log("/" + value + "/" + kategoriKey + "/" + statusKey + "/" + pageParam );
        try {
            setLoading(true);

            const res = await axios.get("/master-barang", {
                params: 
                { 
                    search: value,
                    kategori: kategoriKey,
                    status: statusKey,
                    page: pageParam,
                    limit: 50,
                }
            });
            
            const newData = res.data.data || [];
            const isLastPage = res.data.current_page >= res.data.last_page;

            if (pageParam === 1) {
                setBarang(newData);
            } else {
                setBarang((prev) => [...prev, ...newData]);
            }

            setHasMore(!isLastPage);
            setPage(pageParam + 1);

        } catch (err) {
            console.error("Gagal load data:", err);
        } finally {
            setLoading(false);
        }


    };

     const fetchKategori = async () => {
        try {
            const res = await axios.get("/get-kategori");
            setKategori(res.data);
        } catch (err) {
            console.error("Gagal mengambil kategori:", err);
        }
    };

    const handleChange = (e) => {
        const value = e.target.value;
        setSearch(value);

        if (typingTimeout) {
            clearTimeout(typingTimeout);
        }

        setTypingTimeout(
            setTimeout(() => {
                fetchData(value);
            }, 500)
        );
    };

    const toggleDropdown = () => {
        if (!open) {
        fetchKategori(); // ambil data hanya saat dibuka
        }
        setOpen(!open);
    };

    const toggleDropdownStatus = () => {
        if (!open) {
        // fetchKategori(); // ambil data hanya saat dibuka
        }
        setOpenStatus(!open);
    };

    // const selectOrder = (kodePelanggan,orderNo) => {
    //     const selectedCus = listData.find((item) => item.ID_CUST === kodePelanggan);
    //     const selected = selectedCus.orders.find((item) => item.no_order === orderNo);
    //     setOrderPelangganSelect(selectedCus);
    //     setOrderSelect(selected);
    // };

    const pilihKategori = (nama, kode) => {
        setSelected(nama);
        setKodeSelected(kode);
        setPage(1);
        fetchData(search, kode, selectedStatus, 1);
        setOpen(false); // tutup dropdown
    };

    const pilihStatus = (nama) => {
        setSelectedStatus(nama);
        setPage(1);
        fetchData(search, selectedKode, nama, 1);
        setOpenStatus(false); // tutup dropdown
    };

    const [search, setSearch] = useState("");
    const [listData, setBarang] = useState([]);
    const [kategori, setKategori] = useState([]);
    const [status, setStatus] = useState(["Campur","Ada", "Kosong"]);
    const [OrderSelectPelanggan, setOrderPelangganSelect] = useState(null);
    const [OrderSelect, setOrderSelect] = useState(null);
    const [typingTimeout, setTypingTimeout] = useState(null);
    const dropdownRef = useRef(null);
    const dropdownRefStatus = useRef(null);
    const [selected, setSelected] = useState("Semua Kategori");
    const [selectedStatus, setSelectedStatus] = useState("Ada");
    const [open, setOpen] = useState(false);
    const [openStatus, setOpenStatus] = useState(false);
    const [selectedKode, setKodeSelected] = useState("Semua Kategori");
    

    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [LoadingMengetik, setLoadingMengetik] = useState(false);
    const [loading, setLoading] = useState(false);

    // 1. Ambil data hanya sekali saat mount
    useEffect(() => {
        fetchData("");
    }, []); // kosong, supaya cuma jalan sekali pas awal
    

    // 2. Handle click outside
    useEffect(() => {
        const handleClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
            if (dropdownRefStatus.current && !dropdownRefStatus.current.contains(e.target)) {
                setOpenStatus(false);
            }
        };

        document.addEventListener("mousedown", handleClick);
        return () => {
            document.removeEventListener("mousedown", handleClick);
        };
    }, []); // ⬅️ jangan ikat ke selected, dll. cukup sekali saja


    // 3. Init Flowbite kalau data sudah ada
    useEffect(() => {
        if (listData.length > 0) {
            initFlowbite();
        }
    }, [listData]); // cuma jalan kalau listData berubah


    const firstRender = useRef(true);

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return; 
        }

        if (typingTimeout) clearTimeout(typingTimeout);
        setLoadingMengetik(true);
        const timeout = setTimeout(() => {
            fetchData(search, selectedKode, selectedStatus, 1); // Selalu reset ke page 1 ketika mengetik baru
            setLoadingMengetik(false);
        }, 500);

        setTypingTimeout(timeout);

        return () => clearTimeout(timeout);
    }, [search]);

    




    return (
    <>  
        <div className="flex w-full flex-col px-3 gap-2 mt-1">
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
                    <ul className="max-h-48 h-fit px-3 pb-3 overflow-y-auto text-sm text-gray-700">
                        {kategori.map((item) => (
                        <li key={item.id}>
                            <button
                            onClick={() => pilihKategori(item.keterangan, item.jenis)}
                            className={`w-full text-left py-2 px-2 rounded-sm hover:bg-gray-100 ${
                                selected === item.keterangan
                                ? "text-blue-500 font-semibold"
                                : ""
                            }`}
                            >
                            {item.keterangan}
                            </button>
                        </li>
                        ))}
                    </ul>
                    </div>
                )}
            </div>

            <div className="relative w-full" ref={dropdownRefStatus}>
                <button
                    id="dropdownSearchStatusButton"
                    onClick={toggleDropdownStatus}
                    className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 w-full px-2.5 py-3 inline-flex items-center justify-between"
                    type="button"
                >
                    {selectedStatus}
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

                {openStatus && (
                    <div
                    id="dropdownSearch"
                    className="absolute z-10 bg-white rounded-lg shadow-sm w-full mt-1"
                    >
                    <ul className=" max-h-48 h-fit px-3 pb-3 overflow-y-auto text-sm text-gray-700">
                        {status.map((item) => (
                        <li key={item}>
                            <button
                            onClick={() => pilihStatus(item)}
                            className={`w-full text-left py-2 px-2 rounded-sm hover:bg-gray-100 ${
                                selectedStatus === item
                                ? "text-blue-500 font-semibold"
                                : ""
                            }`}
                            >
                            {item}
                            </button>
                        </li>
                        ))}
                    </ul>
                    </div>
                )}
            </div>

            <form class="flex items-center w-full">   
                <label for="voice-search" class="sr-only">Search</label>
                <div class="relative w-full">
                    <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                        </svg>
                    </div>
                    <input type="text" id="voice-search" class="bg-[#3090FF20] text-gray-500 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 pe-[3rem] p-2.5 focus:outline-0" value={search} onChange={handleChange} placeholder="Cari Barang..." required />
                    <button type="button" class="absolute inset-y-0 end-0 flex items-center pe-3">
                        <div className="p-0.5 bg-gray-400 hover:bg-gray-300 rounded-full text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor">
                                <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                            </svg>
                        </div>
                    </button>
                </div>
            </form>
        </div>




        <div id="accordion-arrow-icon" className="" data-accordion="open">
            {
            listData.map((data) => (
                <>
                    {
                        listData.length >= 1 ?
                        <h2 id={`#accordion-arrow-icon-heading-${data.no_stock}`}>
                            <div className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border border-gray-200">
                                <div className="flex w-full flex-col gap-2 px-3 py-3">
                                    <div className="w-full">
                                        <h3 className="font-extrabold text-base text-gray-800 -mt-1.5">{data.nm_stock}</h3>
                                    </div>
                                    <div className="flex flex-row gap-2 bg-blue-100 rounded-sm p-2">
                                        <div className="w-[30%] text-gray-600 flex items-center">
                                            <h3 className="italic font-bold text-xs">{data.no_stock}</h3>
                                        </div>
                                        <div className="w-[40%] text-gray-600">
                                            <h3 className="italic font-bold text-xs">Harga :</h3>
                                            <h2 className="font-bold text-xs">Rp. {(data.hrg_beli).toLocaleString()}</h2>
                                        </div>
                                        <div className="w-[30%] flex flex-col justify-end">
                                            <h3 className="italic font-bold text-xs text-[#3090FF]">Stok</h3>
                                            <h2 className="font-bold text-xs text-[#3090FF]">{data.saldo} {data.sat}</h2>
                                        </div>
                                    </div>
                                    
                                </div>
                            </div>
                        </h2>
                        :
                        null
                    }
                </>
                ))
            }

            <div className="text-center mt-4 mb-5">
                {loading && <p>🔄 Memuat data...</p>}
                {!loading && hasMore && (
                    <button
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                    onClick={() => fetchData()}
                    >
                    Load Data Lagi
                    </button>
                )}
                {!hasMore && <p className="text-gray-500">📜 Data sudah habis</p>}
            </div>

        </div>
    </>
    )
}

Barang.layout = page => <Layout children={page} title="Katalog Barang" />

export default Barang 