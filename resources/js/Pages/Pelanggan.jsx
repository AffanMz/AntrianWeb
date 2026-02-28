import { Link } from "@inertiajs/react";
import CodeBlock from "../Components/CodeBlocks"
import Layout from "../Layouts/Layout"
import { useEffect, useRef, useState } from "react";


function Pelanggan({ nama }) {

    const fetchData = async (searchValue = search, pageParam = page) => {
        if (loading) return;
        try {
            setLoading(true);

            const res = await axios.get("/customers", {
                params: {
                search: searchValue,
                page: pageParam,
                sales: "SALES",
                limit: 50,
                },
            });

            const newData = res.data.data || [];
            const isLastPage = res.data.current_page >= res.data.last_page;

            if (pageParam === 1) {
                setCustomer(newData);
            } else {
                setCustomer((prev) => [...prev, ...newData]);
            }

            setHasMore(!isLastPage);
            setPage(pageParam + 1);

        } catch (err) {
            console.error("Gagal load data:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setSearch(e.target.value);
        setPage(1);
    };

    const selectOrder = (kodePelanggan,orderNo) => {
        const selectedCus = listData.find((item) => item.ID_CUST === kodePelanggan);
        // const selected = selectedCus.orders?.find((item) => item.no_order === orderNo);
        setOrderPelangganSelect(selectedCus);
        setOrderSelect(selected);
    };

    const getInfoOrder = async (kodePelanggan) => {
        try {
            const res = await axios.get("/show-data", {
                params: { 
                    kode_pelanggan: kodePelanggan,
                    nama_pelanggan: "%",
                    no_nota: "%",
                    awalTanggal: "2025-01-01",
                    sampaiTanggal: "2025-10-19",
                    tglbayar1: "2025-01-01",
                    tglbayar2: "2025-10-19",
                }
            });
            
            setCustomer(prevList =>
                prevList.map(item => 
                    item.ID_CUST === kodePelanggan
                        ? { ...item, NotaPiutang: res.data } // tambahkan / update ItemsPiutang
                        : item
                )
            );

        } 
        catch (err) {
            console.error("Gagal load data:", err);
        }

    };

    const generateRandomId = (length = 6) => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    };
    
    const [search, setSearch] = useState("");
    const [listData, setCustomer] = useState([]);
    const [OrderSelectPelanggan, setOrderPelangganSelect] = useState(null);
    const [OrderSelect, setOrderSelect] = useState(null);
    const [typingTimeout, setTypingTimeout] = useState(null);

    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [LoadingMengetik, setLoadingMengetik] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchData("");
    }, []);

   useEffect(() => {
       if (listData.length > 0) {
           initFlowbite();
       }
   }, [listData]);

    useEffect(() => {
        if (typingTimeout) clearTimeout(typingTimeout);
        setLoadingMengetik(true);
        const timeout = setTimeout(() => {
            fetchData(search, 1);
            setLoadingMengetik(false);
        }, 500);

        setTypingTimeout(timeout);

        return () => clearTimeout(timeout);
    }, [search]);

    
    return (
        <>        
            <div className="flex w-full flex-row px-3 gap-2 mt-1">
                <form className="flex items-center w-full">   
                    <label htmlFor="voice-search" className="sr-only">Search</label>
                    <div className="relative w-full">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                            </svg>
                        </div>
                        <input type="text" id="voice-search" className="bg-[#3090FF20] text-gray-500 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 pe-[3rem] p-2.5 focus:outline-0" value={search} onChange={handleChange} placeholder="Cari Pengguna..." required />
                        {
                            !LoadingMengetik ? 
                            <button type="button" onClick={() => setSearch("")} className="absolute inset-y-0 end-0 flex items-center pe-3">
                                <div className="p-0.5 bg-gray-400 hover:bg-gray-300 rounded-full text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor">
                                        <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                                    </svg>
                                </div>
                            </button>
                        
                            :

                            <button className="absolute inset-y-0 end-0 flex items-center pe-3">
                                <div role="status">
                                    <svg aria-hidden="true" className="w-5 h-5 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/></svg>
                                    <span className="sr-only">Loading...</span>
                                </div>
                            </button>

                        }
                    </div>
                </form>
            </div>

            <div id="accordion-arrow-icon" className="" data-accordion="open">
                <>
                    {   
                        listData.map(data => {
                                
                                const ID_CUST = /^[a-zA-Z0-9]+$/.test(data.ID_CUST) ? data.ID_CUST : generateRandomId(6);
                                return (
                                <>
                                    <h2 key={ID_CUST} id={`accordion-arrow-icon-heading-${ID_CUST}`} onClick={() => Number(data.saldo) > 0 ? getInfoOrder(data.ID_CUST) : null}>
                                        <div className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border border-gray-200 hover:bg-gray-100">
                                            <div className="flex w-full flex-col gap-2 px-3 py-3">
                                                <div className="w-full">
                                                    <h3 className="font-bold text-sm text-gray-900 -mt-1.5">  {data.NM_CUST} - {data.ID_CUST}

                                                    </h3>
                                                </div>

                                                <div className="flex flex-row gap-2" >
                                                    <div className="w-[100%]">
                                                        <div className="flex flex-row bg-[#1AC94E] p-2 rounded-sm" >
                                                            <div className="w-[10%] flex items-center justify-center">
                                                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M480-80q-106 0-173-33.5T240-200q0-24 14.5-44.5T295-280l63 59q-9 4-19.5 9T322-200q13 16 60 28t98 12q51 0 98.5-12t60.5-28q-7-8-18-13t-21-9l62-60q28 16 43 36.5t15 45.5q0 53-67 86.5T480-80Zm1-220q99-73 149-146.5T680-594q0-102-65-154t-135-52q-70 0-135 52t-65 154q0 67 49 139.5T481-300Zm-1 100Q339-304 269.5-402T200-594q0-71 25.5-124.5T291-808q40-36 90-54t99-18q49 0 99 18t90 54q40 36 65.5 89.5T760-594q0 94-69.5 192T480-200Zm0-320q33 0 56.5-23.5T560-600q0-33-23.5-56.5T480-680q-33 0-56.5 23.5T400-600q0 33 23.5 56.5T480-520Zm0-80Z"/></svg>
                                                            </div>
                                                            <div className="w-[90%] flex items-center ps-2">
                                                                <h3 className="font-bold text-xs text-white">{data.ALAMAT1}</h3>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex flex-row gap-2">
                                                    <div className="w-[20%] flex flex-col justify-center items-start bg-gray-200 p-1.5 rounded-sm">
                                                        <h3 className="italic font-bold text-[10px] text-gray-900">Top :</h3>
                                                        <h2 className="font-bold text-xs text-gray-900">{data.TEMPO == null ? 0 : data.TEMPO} Hari</h2>
                                                    </div>
                                                    <div className="w-[35%] flex flex-col justify-center items-start bg-[#3090FF20] p-1.5 rounded-sm">
                                                        <h3 className="italic font-bold text-[10px] text-[#3090FF]">Sisa Plafon :</h3>
                                                        <h2 className="font-extrabold text-xs text-[#3090FF]">{(Number (data.PLAFON ?? 0) - (data.saldo ?? 0 )).toLocaleString()}</h2>
                                                    </div>
                                                    {
                                                        Number(data.saldo) > 0 ?
                                                        <button type="button" style={{ backgroundColor: '#FF303320' }} className="w-[45%] bg-[#FF303320] cursor-pointer justify-between p-1.5 rounded-sm flex"
                                                        data-accordion-target={`#accordion-arrow-icon-body-${ID_CUST}`} 
                                                        aria-expanded="false" 
                                                        aria-controls={`accordion-arrow-icon-body-${ID_CUST}`}
                                                        >
                                                            <div className="rounded-sm">
                                                                <h3 className="italic font-bold text-[10px] text-left text-[#FF3033]">Piutang :</h3>
                                                                <h2 className="font-extrabold text-xs text-[#FF3033]">{Number (data.saldo ?? 0).toLocaleString()}</h2>
                                                            </div>
                                                            <div className="flex justify-center items-center">
                                                                {
                                                                    data.saldo > 0 ?
                                                                        <div className="p-1.5 pt-2 bg-transparent rounded-full text-gray-600">
                                                                            <svg data-accordion-icon className="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                                                                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5 5 1 1 5"/>
                                                                            </svg>
                                                                        </div>
                                                                    :
                                                                        null
                                                                }
                                                            </div>
                                                        </button>

                                                        :

                                                        <div className="w-[45%] bg-[#FF303320] flex flex-col justify-center items-start p-1.5 rounded-sm"                                                    >
                                                            <h3 className="italic font-bold text-[10px] text-[#FF3033]">Piutang :</h3>
                                                            <h2 className="font-extrabold text-xs text-[#FF3033]">{Number (data.saldo).toLocaleString()}</h2>
                                                        </div>
                                                    }

                                                </div>
                                            </div>
                                        
                                        </div>
                                    </h2>

                                    {
                                        Number (data.saldo) > 0 ?
                                            <div id={`accordion-arrow-icon-body-${ID_CUST}`} className="hidden" aria-labelledby={`accordion-arrow-icon-heading-${ID_CUST}`}>
                                                <div className="p-2 border flex flex-col gap-2 border-t-0 border-gray-200 dark:border-gray-700">
                                                    {
                                                        data.NotaPiutang.map((detail) => (
                                                            // <button data-modal-target="static-modal" onClick={() => selectOrder(data.data.ID_CUST,detail.no_nota)} data-modal-toggle="static-modal" className="w-full flex flex-row p-2 px-4 bg-gray-100 hover:bg-gray-200 rounded-lg">
                                                            <div key={detail.no_nota} className="w-full flex flex-row p-2 px-4 bg-gray-100 hover:bg-gray-200 rounded-lg">
                                                                <div className="w-1/2 flex flex-col items-start">
                                                                    <h3 className="font-extrabold text-gray-800 text-xs">{detail.no_nota}</h3>
                                                                    <h3 className="italic text-xs">{new Date(detail.tgl_nota).toLocaleDateString("id-ID")}</h3>
                                                                </div>
                                                                <div className="w-1/2 flex flex-col items-end justify-center ">
                                                                    <h3 className="font-bold text-gray-800 text-xs" >Rp. {Number(detail.nilai_nota ?? 0).toLocaleString()}</h3>
                                                                </div>
                                                                <div className="w-1/2 flex flex-col items-end justify-center ">
                                                                    <h3 className="font-bold text-[#FF3033] text-xs" >Rp. {Number(detail.sisa_nota ?? 0).toLocaleString()}</h3>
                                                                </div>
                                                            </div>
                                                        ))

                                                    }
                                                    
                                                    { !(data.NotaPiutang.length > 0) && 
                                                        <div className="text-center mt-4 mb-5">
                                                            <p>🔄 Memuat data...</p>
                                                        </div>
                                                    }
                                                </div>
                                            </div>
                                        :
                                        null
                                    }

                                </>
                            )}
                        )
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
                        { !hasMore && <p className="text-gray-500">📜 Data sudah habis</p> }
                    </div>
                </>
            </div>

            <div id="static-modal" data-modal-backdrop="static" tabIndex="-1" aria-hidden="true" className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[80] justify-center items-center w-full md:inset-0 h-full bg-[#59595995]">
                        <div className="relative p-4 w-full h-full max-h-screen">
                            <div className="relative h-full bg-white rounded-lg flex flex-col shadow-sm">
                                {
                                    OrderSelect != null ? 
                                    <>
                                        <div className="flex items-start justify-center p-4 md:p-5 border-b rounded-t border-gray-200">
                                            <h3 className="text-xl font-bold text-blue-500">
                                                No. Order - {OrderSelect.no_order}
                                            </h3>
                                        </div>
                                        <div className="space-y-1 h-full overflow-y-auto">
                                            <div className="px-4 py-2">
                                                <div>
                                                    <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                                        Nama - Kode Pelanggan
                                                    </h4>
                                                    <div className="flex flex-row justify-between items-center -mt-2">
                                                        <div className="w-[100%]">
                                                            <h4 className="text-base font-semibold truncate leading-relaxed text-gray-800">
                                                                {OrderSelectPelanggan.NM_CUST + " - " + OrderSelectPelanggan.ID_CUST}
                                                            </h4>
                                                        </div>
                                                        {/* <button className="text-blue-500 p-2 hover:bg-gray-200 rounded-full -mt-3">
                                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className="w-7 h-7" fill="currentColor">
                                                                <path d="M480-240Zm-320 80v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q37 0 73 4.5t72 14.5l-67 68q-20-3-39-5t-39-2q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32h240v80H160Zm400 40v-123l221-220q9-9 20-13t22-4q12 0 23 4.5t20 13.5l37 37q8 9 12.5 20t4.5 22q0 11-4 22.5T903-340L683-120H560Zm300-263-37-37 37 37ZM620-180h38l121-122-18-19-19-18-122 121v38Zm141-141-19-18 37 37-18-19ZM480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47Zm0-80q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Z"/>
                                                            </svg>
                                                        </button> */}
                                                    </div>
                                                </div>
                                                <div className="flex flex-row">
                                                    <div className="w-1/2">
                                                        <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                                            Tanggal / Waktu
                                                        </h4>
                                                        <h4 className="text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                            { OrderSelect.tgl_order.split('T')[0]}
                                                        </h4>
                                                    </div>
                                                    <div className="w-1/2">
                                                        <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                                            Salesman
                                                        </h4>
                                                        <h4 className="text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                            { OrderSelect.sales.nama_sales }
                                                        </h4>
                                                    </div>
                                                </div>
                                                <div className="flex flex-row">
                                                    <div className="w-full">
                                                        <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                                            Divisi
                                                        </h4>
                                                        <h4 className="text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                            {OrderSelect.kode_kategori + " - KOSMETIK"}
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex flex-col">
                                                <div className="w-full bg-blue-200 p-4">
                                                    <div className="flex flex-col gap-2">
                                                        <div className="flex flex-row">
                                                            <div className="w-3/12">
                                                                <h4 className=" text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                                    DPP
                                                                </h4>
                                                            </div>
                                                            <div className="w-3/12 flex justify-end">
                                                                <h4 className=" text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                                    Rp.
                                                                </h4>
                                                            </div>
                                                            <div className="w-6/12 flex justify-end">
                                                                <h4 className=" text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                                    {OrderSelect.total_dpp.toLocaleString()}
                                                                </h4>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-row">
                                                            <div className="w-3/12">
                                                                <h4 className=" text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                                    PNN
                                                                </h4>
                                                            </div>
                                                            <div className="w-3/12 flex justify-end">
                                                                <h4 className=" text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                                    Rp.
                                                                </h4>
                                                            </div>
                                                            <div className="w-6/12 flex justify-end">
                                                                <h4 className=" text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                                    {OrderSelect.total_ppn.toLocaleString()}
                                                                </h4>
                                                            </div>
                                                        </div>
                                                        <div className="h-[2px] bg-gray-800"></div>
                                                        
                                                        <div className="flex flex-row">
                                                            <div className="w-3/12">
                                                                <h4 className=" text-base font-semibold truncate -mt-2 leading-relaxed text-blue-600">
                                                                    Total
                                                                </h4>
                                                            </div>
                                                            <div className="w-3/12 flex justify-end">
                                                                <h4 className=" text-base font-semibold truncate -mt-2 leading-relaxed text-blue-600">
                                                                    Rp.
                                                                </h4>
                                                            </div>
                                                            <div className="w-6/12 flex justify-end">
                                                                <h4 className=" text-base font-semibold truncate -mt-2 leading-relaxed text-blue-600">
                                                                    {OrderSelect.total_netto.toLocaleString()}
                                                                </h4>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="w-full">
                                                    {
                                                        OrderSelect.details.map((detail) => (
                                                            <div className="flex flex-row px-5 bg-white py-2 border-b-2 border-gray-300 items-center  hover:bg-gray-100 justify-center" >
                                                                <div className="w-[100%] flex flex-col items-start gap-0.5">
                                                                    <h3 className="font-bold italic text-xs text-gray-600">{detail.barang.nama_barang}</h3>
                                                                    <div className="flex flex-row w-full gap-2">
                                                                        <h3 className="font-bold text-xs w-1/3 text-gray-600">{detail.jumlah}  x  {detail.harga.toLocaleString()}</h3>
                                                                        <h3 className="font-bold text-xs w-2/3 text-[#3090FF]"> = Rp. {detail.total.toLocaleString()}</h3>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                    :
                                    null
                                }
                                <div className="flex items-center h-[3rem] border-gray-200 rounded-b dark:border-gray-600">
                                    <button data-modal-hide="static-modal" type="button" className="w-full h-full text-sm font-medium text-white focus:outline-none bg-red-600 rounded-b-lg hover:bg-red-700 hover:text-white focus:z-10 focus:ring-4 focus:ring-gray-100">Tutup</button>
                                </div>
                            </div>
                        </div>
            </div>
        </>
    )
    
}

Pelanggan.layout = page => <Layout children={page} title="Katalog Pelanggan" />

export default Pelanggan 