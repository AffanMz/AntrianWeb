import { Link } from "@inertiajs/react";
import CodeBlock from "../Components/CodeBlocks"
import Layout from "../Layouts/Layout"
import { useEffect, useRef, useState } from "react";


const sections = [
    { id: "intro", title: "Introduction" },
    { id: "instal", title: "Installation" },
];


function Order({ nama })
{

    const fetchData = async (searchValue = search, pageParam = pagePelanggan) => {
        if (loadingPelanggan) return;
        try {
            setloadingPelanggan(true);

            const res = await axios.get("/customers", {
                params: {
                search: searchValue,
                page: pageParam,
                aktif:"Y",
                sales:"SALES",
                limit: 20,
                },
            });

            const newData = res.data.data || [];
            const isLastPage = res.data.current_page >= res.data.last_page;

            if (pageParam === 1) {
                setMasterCustomer(newData);
            } else {
                setMasterCustomer((prev) => [...prev, ...newData]);
            }

            sethasMorePelanggan(!isLastPage);
            setPagePelanggan(pageParam + 1);

        } catch (err) {
            console.error("Gagal load data:", err);
        } finally {
            setloadingPelanggan(false);
        }
    };

    const fetchDataSisaSO = async (NoNota = searchNoSO, kode_cust = "", tglawal = tglAwal, tglakhir = tglAkhir, nostock = "", nmstock = "") => {
        
        if (loadingSisaSo) return;
        
        try 
        {
            setListDataSisaSo([]);
            setloadingSisaSo(true);

            const res = await axios.get("/sisa-so", 
            {
                params: {
                no_nota: NoNota,
                kode_cust: kode_cust,
                awalTanggal:tglawal,
                sampaiTanggal:tglakhir,
                no_stock: nostock,
                nm_stock: nmstock,
                },
            });


            setListDataSisaSo(res.data);
        } 
        catch (err) 
        {
            console.error("Gagal load data:", err);
        }
        finally 
        {
            setloadingSisaSo(false);
        }
        
    };

    const fetchDataSisaDetailSO = async (dataNota) => {
        
        try 
        {
            setSelectSO(dataNota);
            setSelectDetilSO([]);
            
            const res = await axios.get("/sisadetail-so", 
            {
                params: {
                    no_nota: dataNota.no_bukti,
                },
            });
                
            setSelectDetilSO(res.data);

        } 
        catch (err) 
        {
            console.error("Gagal load data:", err);
        }
       
    };

    const fetchDataBarang = async (value = search, kategoriKey = selectedKode , statusKey = "", pageParam = page) => {
        if (loadingKategori) return;
        try {
            setloadingKategori(true);

            const res = await axios.get("/master-barang", {
                params: 
                { 
                    search: value,
                    kategori: kategoriKey,
                    status: "Campur",
                    page: pageParam,
                    aktif:"Y",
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

            sethasMoreKategori(!isLastPage);
            setPageKategori(pageParam + 1);

        } catch (err) {
            console.error("Gagal load data:", err);
        } finally {
            setloadingKategori(false);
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

    const fetchDataPel = async (value) => {
        try {
            const res = await axios.get("/master-customers", {
                params: { search: value }
            });
            setMasterCustomer(res.data);
        } 
        catch (err) {
            console.error("Gagal load data:", err);
        }
    };

    const createSalesOrder = async () => {
        try {

            orderHeader.kode_divisi = selectedKode;
            orderHeader.divisi = selected;

            const res = await axios.post("/insertOrder", {
                header: orderHeader,
                details: details,
            });

            if(res.data.status) {
                setdisplayView(true);
                setResponStatus(res.data);
            } else {
                setResponStatus(res.data);
            }

            fetchDataSisaSO();

        } 
        catch (err) {
            console.error("Gagal load data:", err);
        }
    };

    const updateDetailOrder = async (detail) => {
        try {
            const res = await axios.post("/updateDetail", {
                details: detail,
            });

            if(res.data.status) {
                setdisplayView(true);
                setResponStatus(res.data);
            } else {
                setResponStatus(res.data);
            }


        } 
        catch (err) {
            console.error("Gagal load data:", err);
        }
    };

    const handleChange = (e) => {
        setsearchpelanggan(e.target.value);
        setPagePelanggan(1);
    };

    const showOrderHistori = async (dataOrder) => {

        
        const res = await axios.get("/order-item", {
            params: { no_order: dataOrder.no_order }
        });

        
        if(res.data.length >= 1) {
            let order = res.data[0];
            setOrderHeader({
                ID_CUST: order.pelanggan.ID_CUST,
                NM_CUST: order.pelanggan.NM_CUST,
                tgl_order: order.tgl_order,
                divisi: order.kategori.nama_kategori,
                kode_divisi: order.kategori.kode_kategori,
            });

            setDetails(order.details);

            setUpdateOrder(true);
            document.getElementById("openAddOrder")?.click();
        }
    };

    const [detilNota, setDetilNota] = useState([]);
    const [responStatus, setResponStatus] = useState();
    const [search, setSearch] = useState("");
    const [searchNoSO, setSearchNoSO] = useState("");
    const [searchpelanggan, setsearchpelanggan] = useState("");
    const [idDetil, setIdDetil] = useState(1);
    const [qty, setQty] = useState(1);
    const [disPer, setdisPer] = useState(0);
    const [disRp, setdisRp] = useState(0);
    const [listBarang, setBarang] = useState([]);
    const [listDataSisaSo, setListDataSisaSo] = useState([]);
    const [selectSO, setSelectSO] = useState();
    const [selectDetilSO, setSelectDetilSO] = useState([]);
    const [listKategoti, setListKategoti] = useState([]);
    const [addItem, setAddItem] = useState(false);
    const [displayView, setdisplayView] = useState(false);
    const [updateOrder, setUpdateOrder] = useState(false);
    const [statusEdit, setStatusEdit] = useState(false);
    const [itemSelect, setItemSelect] = useState();
    const [addItemQty, setAddItemQty] = useState(false);
    const [listData, setCustomer] = useState([]);
    const [listDataMaster, setMasterCustomer] = useState([]);
    const [typingTimeout, setTypingTimeout] = useState(null);
    const [details, setDetails] = useState([]);
    const [searchPel, setSearchPel] = useState("");
    const [LoadingMengetik, setLoadingMengetik] = useState(false);
    const [OrderSelect, setOrderSelect] = useState(null);
    
    const [loadingSisaSo, setloadingSisaSo] = useState(false);

    const [loadingPelanggan, setloadingPelanggan] = useState(false);
    const [pagePelanggan, setPagePelanggan] = useState(1);
    const [hasMorePelanggan, sethasMorePelanggan] = useState(false);
    
    const dropdownRef = useRef(null);
    const [selected, setSelected] = useState("Pilih Kategori");
    const [kategori, setKategori] = useState([]);
    const [open, setOpen] = useState(false);
    const [selectedKode, setKodeSelected] = useState("Pilih Kategori");
    

    const [loadingKategori, setloadingKategori] = useState(false);
    const [hasMoreKategori, sethasMoreKategori] = useState(false);
    const [pageKategori, setPageKategori] = useState(1);

    const toLocalDate = (d) => {
        return d.toLocaleDateString("en-CA"); // hasil: YYYY-MM-DD sesuai zona user
    };

    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

    const [tglAwal, setTglAwal] = useState(() => toLocalDate(firstDay)); // 1 bulan ini (lokal user)
    const [tglAkhir, setTglAkhir] = useState(() => toLocalDate(today));  // hari ini (lokal user)
    
    


    const getInfoOrder = async (kodePelanggan) => {
        try {
            const today = new Date();

            // Format helper: YYYY-MM-DD
            const format = (d) =>
                d.toISOString().split("T")[0];

            // 1 Januari tahun ini
            const firstDayOfYear = new Date(today.getFullYear(), 0, 1);


            const res = await axios.get("/show-data", {
                params: { 
                    kode_pelanggan: kodePelanggan,
                    nama_pelanggan: "%",
                    no_nota: "%",
                    awalTanggal: format(firstDayOfYear),
                    sampaiTanggal: format(today),
                    tglbayar1: format(firstDayOfYear),
                    tglbayar2: format(today),
                }
            });
            
            setMasterCustomer(prevList =>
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
    
    useEffect(() => {
        if (typingTimeout) clearTimeout(typingTimeout);
        setLoadingMengetik(true);
        const timeout = setTimeout(() => {
            fetchData(searchpelanggan, 1);
            setLoadingMengetik(false);
        }, 500);

        setTypingTimeout(timeout);

        return () => clearTimeout(timeout);
    }, [searchpelanggan]);

    useEffect(() => {
        const handleClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClick);

        return () => {
            document.removeEventListener("mousedown", handleClick);
        };
        
    }, []);

    useEffect(() => {
        fetchData("");
    }, []);

    useEffect(() => {
        if (listData.length > 0) {
            initFlowbite();
        }
        if (listDataMaster.length > 0) {
            initFlowbite();
        }
        if (listDataSisaSo?.Header?.length > 0) {
            initFlowbite();
        }
    }, [listData, listDataMaster, listDataSisaSo]);

    const [orderHeader, setOrderHeader] = useState({
        ID_CUST: "",
        NM_CUST: "",
        tgl_order: new Date().toISOString().split("T")[0],
        divisi: "",
        TEMPO: "",
        disc_Sanitary: "",
        disc_Fitting: "",
        keterangan: "",
        kode_divisi: "",
    });

    const handleSelectCustomer = (customer) => {
        setOrderHeader((prev) => ({
        ...prev,
        ID_CUST: customer.ID_CUST,
        disc_Sanitary: Number(customer?.disc_Sanitary) ?? 0,
        disc_Fitting: Number(customer?.disc_Fitting) ?? 0,
        NM_CUST: customer.NM_CUST,
        TEMPO: Number(customer?.TEMPO) ?? 0,
        keterangan:""
    }));
    };

    const countTotal = (e) => {
        let data = e.target.value;

        if (data <= 0 ) {
            data = 1
        } 
        
        setQty(data);

        setNewDetail
        ({
            id_detail: newDetail.id_detail,
            kode_barang : newDetail.kode_barang,
            nama_barang : newDetail.nama_barang,
            jumlah: data,
            harga: newDetail.harga,
            dpp: (data*newDetail.harga),
            disc_per: newDetail.disc_per,
            disc_rp: newDetail.disc_rp,
            disc_per_rp: (data*newDetail.harga * (newDetail.disc_per/100)),
            jumlahbns: newDetail.jumlahbns,
            total: ((data*newDetail.harga - (data*newDetail.harga * (newDetail.disc_per/100))) - newDetail.disc_rp ),
        });
    };

    const countDisc = (e, status) => {
        let data1 = e.target.value;
        let dataStatus = status;
        if (data1 <= 0 ) {
            data1 = 0
        } 
        
        if (dataStatus == "Rp") {
            setdisRp(data1);
            setNewDetail
            ({
                id_detail: newDetail.id_detail,
                kode_barang : newDetail.kode_barang,
                nama_barang : newDetail.nama_barang,
                jumlah: newDetail.jumlah,
                harga: newDetail.harga,
                dpp: newDetail.dpp,
                disc_per: newDetail.disc_per,
                disc_rp: newDetail.disc_rp,
                disc_per_rp: (newDetail.dpp * (newDetail.disc_per/100)),
                jumlahbns: data1,
                total: ((newDetail.dpp - (newDetail.dpp * (newDetail.disc_per/100))) -  newDetail.disc_rp),
            });
        } else {
            setdisPer(data1);
            setNewDetail
            ({
                id_detail: newDetail.id_detail,
                kode_barang : newDetail.kode_barang,
                nama_barang : newDetail.nama_barang,
                jumlah: newDetail.jumlah,
                harga: newDetail.harga,
                dpp: newDetail.dpp,
                disc_per: data1,
                disc_per_rp: (newDetail.dpp * (data1/100)),
                jumlahbns: newDetail.jumlahbns,
                disc_rp: newDetail.disc_rp,
                total: ((newDetail.dpp - (newDetail.dpp * (data1/100))) - newDetail.disc_rp ),
            });
        }

    };

    const handleChangeCustomer = () => {
        setOrderHeader((prev) => ({
        ...prev,
        ID_CUST: "",
        NM_CUST: "",
        }));
    };

    const addDetail = () => {
        setDetails([...details, { ...newDetail}]);
        setIdDetil(idDetil+1);
        setNewDetail
        ({ 
            id_detail: "",
            kode_barang: "",
            nama_barang: "",
            jumlah: 1,
            harga: 0,
            dpp: 0,
            disc_per: 0,
            disc_rp: 0,
            total: 0,
        });
        
        setAddItemQty(false);
        setAddItem(false);
        setdisPer(0);
        setdisRp(0);
        setQty(0);
    };

    const handleEdit = (updatedDetail) => {
        setDetails(details.map(item =>
            item.id_detail === updatedDetail.id_detail ? { ...item, ...updatedDetail } : item
        ));
        setAddItemQty(false);
    };

    const removeDetail = (removeDetail) => {
        setDetails(details.filter(item => item.id_detail !== removeDetail.id_detail));
    };

    const [newDetail, setNewDetail] = useState({
        id_detail: "",
        kode_barang: "",
        nama_barang : "",
        jumlah: 1,
        harga: 0,
        dpp: 0,
        disc_per: 0,
        disc_rp: 0,
        disc_per_rp: 0,
        jumlahbns: 0,
        total: 0,
    });

    const handleShowAdd = () => {
        setAddItem(true);
    };

    const handleShowAddQty = (value) => {
        setItemSelect(value);
        setStatusEdit(false);
        setQty(1);
        setdisRp(0);
        setdisPer(selectedKode == "FITTING" ? Number(orderHeader.disc_Fitting) : (selectedKode == "SANITARI" ? Number(orderHeader.disc_Sanitary) : 0));
        var discbawaan = selectedKode == "FITTING" ? Number(orderHeader.disc_Fitting) : (selectedKode == "SANITARI" ? Number(orderHeader.disc_Sanitary) : 0);
        setNewDetail
        ({
            id_detail: value.no_stock + "-" + idDetil.toString(),
            kode_barang : value.no_stock,
            nama_barang : value.nm_stock,
            jumlah: 1,
            harga: Number(value.hrg_JualA),
            dpp: (1*Number(value.hrg_JualA)),
            disc_per: discbawaan,
            disc_rp: 0,
            total: (1*value.hrg_JualA - (((1*value.hrg_JualA) * discbawaan) /100)),
        }) 
        setAddItemQty(true);

        console.log(newDetail);
    };

    const handleEditAddQty = (value, formatEdit = "") => {
        if(formatEdit == "") {
            setStatusEdit(true);
            setNewDetail(value);
            setQty(value.jumlah);
            setdisRp(value.jumlahbns);
            setdisPer(value.disc_per);
            setAddItemQty(true);
        }
        else 
        {
            setStatusEdit(true);
            setNewDetail({
                id_detail: "",
                kode_barang: "",
                nama_barang : "",
                jumlah: 1,
                harga: 0,
                dpp: 0,
                disc_per: 0,
                disc_rp: 0,
                disc_per_rp: 0,
                jumlahbns: 0,
                total: 0,
            });
            setQty(value.jumlah);
            setdisRp(value.jumlahbns);
            setdisPer(value.disc_per);
            setAddItemQty(true);
        }
    };

    const handleChangePel = (e) => {
        const value = e.target.value;
        setSearchPel(value);

        if (typingTimeout) {
            clearTimeout(typingTimeout);
        }

        setTypingTimeout(
            setTimeout(() => {
                fetchDataBarang(value, selectedKode, "Campur", 1);
            }, 500)
        );
    };

    const handleChangeSearch = (e) => {
        const value = e.target.value;
        setSearchNoSO(value);

        if (typingTimeout) {
            clearTimeout(typingTimeout);
        }

        setTypingTimeout(
            setTimeout(() => {
                fetchDataSisaSO(value);
            }, 500)
        );
    };
        
    const newOrder = () => {
        setDetails([]);
        setSelected("Pilih Kategori");
        setKodeSelected("Pilih Kategori");
        setOrderHeader({
            ID_CUST: "",
            NM_CUST: "",
            tgl_order: new Date().toISOString().split("T")[0],
            divisi: "",
            disc_Sanitary: 0,
            disc_Fitting: 0,
            kode_divisi: "",
            keterangan: "",
            TEMPO: "",
        });
        setdisplayView(false);
    };

    const generateRandomId = (length = 6) => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    };

    const pilihKategori = (nama, kode) => {
        setSelected(nama);
        fetchDataBarang(search, kode, "Campur", 1);
        setKodeSelected(kode);
        setOpen(false); // tutup dropdown
    };
    
    const toggleDropdown = () => {
        if (!open) {
        fetchKategori(); // ambil data hanya saat dibuka
        }
        setOpen(!open);
    };


    useEffect(() => {
        fetchDataSisaSO("", "", tglAwal, tglAkhir, "", "");
        // initFlowbite(); 
        
    }, [tglAwal, tglAkhir]);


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


    // const handleAddDetail = () => {
    //     setDetails([...details, { ...newDetail, dpp: newDetail.jumlah * newDetail.harga }]);
    //     setNewDetail({ kode_barang: "", jumlah: 1, harga: 0, dpp: 0 });
    // };

    

    return (
    <>        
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
        <div className="flex w-full flex-col px-3 gap-2 mt-1">
            <button id="openAddOrder" data-modal-target="static-modal" data-modal-toggle="static-modal" className="block cursor-pointer text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" type="button">
                Buat Order
            </button>
            <form className="flex items-center w-full">   
                <label htmlFor="voice-search" className="sr-only">Search</label>
                <div className="relative w-full">
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                        </svg>
                    </div>
                    <input type="text" id="voice-search" className="bg-[#3090FF20] text-gray-600 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 pe-[3rem] p-2.5 focus:outline-0" value={searchNoSO} onChange={(e) => handleChangeSearch(e)} placeholder="Cari Nomer Order" required />
                    <button type="button" className="absolute inset-y-0 end-0 flex items-center pe-3">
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
                listDataSisaSo?.headers?.map(data => {
                    const safeId = /^[a-zA-Z0-9]+$/.test(data.no_bukti) ? data.no_bukti : generateRandomId(6);                            
                    return (
                        <>
                            <div id={`accordion-arrow-icon-heading-${safeId}`}>
                                <div className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border border-gray-200 hover:bg-gray-100">
                                    <div className="flex w-full flex-col gap-2 px-3 py-2">
                                        <div className="w-full">
                                            <h3 className="italic font-bold text-sm text-[#3090FF]">
                                                {data.no_bukti} 
                                                <span className="ms-3">
                                                    {new Date(data.tgl_bukti).toLocaleDateString("id-ID")}
                                                </span>
                                            </h3>
                                            <h3 className="font-bold text-base text-gray-900 -mt-0.5">{data.nama_cust} - {data.kode_cust}</h3>
                                        </div>

                                        {/* <div className="flex flex-row bg-[#1AC94E] p-2 rounded-sm" >
                                            <div className="w-[10%] flex items-center justify-center">
                                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M480-80q-106 0-173-33.5T240-200q0-24 14.5-44.5T295-280l63 59q-9 4-19.5 9T322-200q13 16 60 28t98 12q51 0 98.5-12t60.5-28q-7-8-18-13t-21-9l62-60q28 16 43 36.5t15 45.5q0 53-67 86.5T480-80Zm1-220q99-73 149-146.5T680-594q0-102-65-154t-135-52q-70 0-135 52t-65 154q0 67 49 139.5T481-300Zm-1 100Q339-304 269.5-402T200-594q0-71 25.5-124.5T291-808q40-36 90-54t99-18q49 0 99 18t90 54q40 36 65.5 89.5T760-594q0 94-69.5 192T480-200Zm0-320q33 0 56.5-23.5T560-600q0-33-23.5-56.5T480-680q-33 0-56.5 23.5T400-600q0 33 23.5 56.5T480-520Zm0-80Z"/></svg>
                                            </div>
                                            <div className="w-[90%] flex items-center ps-2">
                                                <h3 className="font-bold text-xs text-white">{data.alamat}</h3>
                                            </div>
                                        </div> */}

                                        <div className="flex flex-row gap-2 bg-blue-100 rounded-sm p-2">
                                            <div className="w-[50%] ">
                                                <h3 className="italic text-gray-600 font-bold text-xs">Nilai SO :</h3>
                                                <h2 className="font-bold text-blue-600 text-sm">{Number (data.head_nilai_so).toLocaleString()}</h2>
                                            </div>
                                            <div className="w-[50%] ">
                                                <h3 className="italic text-gray-600 font-bold text-xs">Nilai Sisa :</h3>
                                                <h2 className="font-bold text-blue-600 text-sm">{Number (data.head_nilai_sisa).toLocaleString()}</h2>
                                            </div>
                                        </div>
                                        <div className="w-full h-auto" onClick={() => fetchDataSisaDetailSO(data)}>
                                            <button type="button" data-modal-target="static-modal-detil" data-modal-toggle="static-modal-detil"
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
            <div className="text-center mt-4 mb-5">
                {loadingSisaSo && <p>🔄 Memuat data...</p>}
                { !loadingSisaSo && <p className="text-gray-500 text-sm">📜 Data habis, Total {listDataSisaSo?.headers?.length} Order</p> }
            </div>
        </div>


        <div id="static-modal" data-modal-backdrop="static" tabIndex="-1" aria-hidden="true" className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[80] justify-center items-center w-full md:inset-0 h-full bg-[#59595995]">
            <div className="relative p-0 w-full md:w-[30rem] lg:w-[32rem] lg:py-10 md:py-5 h-full max-h-screen">
                <div className="relative h-full bg-white flex flex-col shadow-sm">
                    { displayView ?
                        <>
                            <div className="flex gap-4 items-center justify-start p-4 md:p-5 border-b rounded-t bg-green-500 border-gray-200">
                                <svg xmlns="http://www.w3.org/2000/svg" className="text-xl w-[25px] h-[25px] text-white" viewBox="0 -960 960 960" fill="currentColor">
                                    <path d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/>
                                </svg>
                                <h3 className="text-xl font-bold text-white">
                                    {responStatus.no_order}
                                </h3>
                            </div>
                        </>
                        :
                        <>
                            <div className="flex items-center justify-center p-4 md:p-5 border-b rounded-t border-gray-200">
                                <h3 className="text-xl font-bold text-blue-500">
                                    Buat Order
                                </h3>
                            </div>
                        </>
                    }

                    <div className="space-y-1 h-full overflow-y-auto relative flex flex-col">
                        <div className="px-4 py-2 relative flex flex-col justify-between" >

                            {orderHeader.ID_CUST === "" ? (
                                // === PILIH PELANGGAN ===
                                <div className="absolute z-10 top-0 left-0 flex flex-col gap-2.5 border-x border-gray-100 px-0 h-full w-full py-2 bg-white">
                                    <div className="flex w-full flex-row gap-2 mt-1">
                                        <form className="flex items-center w-full">   
                                            {/* <label htmlFor="voice-search" className="sr-ony">Search</label> */}
                                            <div className="relative w-full px-2">
                                                <div className="absolute inset-y-0 start-0 flex items-center ps-5 pointer-events-none">
                                                    <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                                                    </svg>
                                                </div>
                                                <input type="text" id="voice-search" className="bg-[#3090FF20] text-gray-500 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 pe-[3rem] p-2.5 focus:outline-0" value={searchpelanggan} onChange={handleChange} placeholder="Cari Pengguna..." required />
                                                {
                                                    !LoadingMengetik ? 
                                                    <button type="button" onClick={() => setsearchpelanggan("")} className="absolute inset-y-0 end-0 flex items-center pe-5">
                                                        <div className="p-0.5 bg-gray-400 hover:bg-gray-300 rounded-full text-white">
                                                            <svg xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor">
                                                                <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                                                            </svg>
                                                        </div>
                                                    </button>
                                                
                                                    :

                                                    <button className="absolute inset-y-0 end-0 flex items-center pe-5">
                                                        <div role="status">
                                                            <svg aria-hidden="true" className="w-5 h-5 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/></svg>
                                                            <span className="sr-only">Loading...</span>
                                                        </div>
                                                    </button>

                                                }
                                            </div>
                                        </form>
                                    </div>

                                    <div id="accordion-arrow-icon" className="bg-white" data-accordion="open">
                                        <>
                                            {   
                                                listDataMaster.map(data => {
                                                        
                                                        var ID_CUST = /^[a-zA-Z0-9]+$/.test(data.ID_CUST) ? data.ID_CUST : generateRandomId(6);                                                       
                                                        return (
                                                        <>
                                                            <h2 key={ID_CUST + "-sub"} id={`accordion-arrow-icon-heading-${ID_CUST}`} onClick={() => Number(data.saldo) > 0 ? getInfoOrder(data.ID_CUST) : null}>
                                                                <div className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border border-gray-200 hover:bg-gray-100">
                                                                    <div className="flex w-full flex-col gap-2 px-3 py-3">
                                                                        <div className="w-full">
                                                                            <h3 className="font-bold text-sm text-gray-900 -mt-1.5">  {data.NM_CUST} - {data.ID_CUST}

                                                                            </h3>
                                                                        </div>

                                                                        <div className="flex flex-row gap-2" >
                                                                            <div className="w-[80%]">
                                                                                <div className="flex flex-row bg-[#1AC94E] p-2 rounded-sm" >
                                                                                    <div className="w-[10%] flex items-center justify-center">
                                                                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M480-80q-106 0-173-33.5T240-200q0-24 14.5-44.5T295-280l63 59q-9 4-19.5 9T322-200q13 16 60 28t98 12q51 0 98.5-12t60.5-28q-7-8-18-13t-21-9l62-60q28 16 43 36.5t15 45.5q0 53-67 86.5T480-80Zm1-220q99-73 149-146.5T680-594q0-102-65-154t-135-52q-70 0-135 52t-65 154q0 67 49 139.5T481-300Zm-1 100Q339-304 269.5-402T200-594q0-71 25.5-124.5T291-808q40-36 90-54t99-18q49 0 99 18t90 54q40 36 65.5 89.5T760-594q0 94-69.5 192T480-200Zm0-320q33 0 56.5-23.5T560-600q0-33-23.5-56.5T480-680q-33 0-56.5 23.5T400-600q0 33 23.5 56.5T480-520Zm0-80Z"/></svg>
                                                                                    </div>
                                                                                    <div className="w-[90%] flex items-center ps-2">
                                                                                        <h3 className="font-bold text-xs text-white">{data.ALAMAT1}</h3>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                            <div className="w-[20%]">
                                                                                <div className="flex flex-row p-2 h-full justify-center bg-blue-500 hover:bg-blue-600 rounded-sm" >
                                                                                    <div className="w-[100%] flex justify-center items-center text-white" onClick={() => handleSelectCustomer(data)}>
                                                                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M720-400v-120H600v-80h120v-120h80v120h120v80H800v120h-80Zm-360-80q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM40-160v-112q0-34 17.5-62.5T104-378q62-31 126-46.5T360-440q66 0 130 15.5T616-378q29 15 46.5 43.5T680-272v112H40Zm80-80h480v-32q0-11-5.5-20T580-306q-54-27-109-40.5T360-360q-56 0-111 13.5T140-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T440-640q0-33-23.5-56.5T360-720q-33 0-56.5 23.5T280-640q0 33 23.5 56.5T360-560Zm0-80Zm0 400Z"/></svg>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>

                                                                        <div className="flex flex-row gap-2">
                                                                            <div className="w-[20%] flex flex-col justify-center items-start bg-gray-200 p-1.5 rounded-sm">
                                                                                <h3 className="italic font-bold text-[10px] text-sm  text-gray-900">Top :</h3>
                                                                                <h2 className="font-bold text-xs text-gray-900">{data.TEMPO == null ? 0 : data.TEMPO} Hari</h2>
                                                                            </div>
                                                                            <div className="w-[35%] flex flex-col justify-center items-start bg-[#3090FF20] p-1.5 rounded-sm">
                                                                                <h3 className="italic font-bold text-[10px] text-sm text-[#3090FF]">Sisa Plafon :</h3>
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
                                                                                        <h3 className="italic font-bold text-xs text-[#FF3033]">Piutang :</h3>
                                                                                        <h2 className="font-extrabold text-sm text-[#FF3033]">{Number (data.saldo ?? 0).toLocaleString()}</h2>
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
                                                                                    <h3 className="italic font-bold text-xs text-[#FF3033]">Piutang :</h3>
                                                                                    <h2 className="font-extrabold text-sm text-[#FF3033]">{Number (data.saldo).toLocaleString()}</h2>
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
                                                                                    <div className="w-full flex flex-row p-2 px-4 bg-gray-100 hover:bg-gray-200 rounded-lg">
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
                                                {loadingPelanggan && <p>🔄 Memuat data...</p>}
                                                {!loadingPelanggan && hasMorePelanggan && (
                                                    <button
                                                    className="px-4 py-2 bg-blue-500 text-white rounded"
                                                    onClick={() => fetchData()}
                                                    >
                                                    Load Data Lagi
                                                    </button>
                                                )}
                                                { !hasMorePelanggan && <p className="text-gray-500">📜 Data sudah habis</p> }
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
                                                                                        {OrderSelectPelanggan.NM_CUST + " - " + OrderSelectPelanggan.data.ID_CUST}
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

                                </div>
                            ) : (
                                <>

                                    <div>
                                        <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                            Nama - Kode Pelanggan
                                        </h4>
                                        <div className="flex flex-row justify-between items-center -mt-2">
                                            <div className="w-[85%]">
                                                <h4 className="text-base font-semibold truncate leading-relaxed text-gray-800">
                                                    {orderHeader.NM_CUST} - {orderHeader.ID_CUST}
                                                </h4>
                                            </div>
                                            {/* {updateOrder || displayView ?  
                                            null
                                            :
                                            <>
                                                <button onClick={handleChangeCustomer} className="text-blue-500 p-2 hover:bg-gray-200 rounded-full -mt-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className="w-7 h-7" fill="currentColor">
                                                        <path d="M480-240Zm-320 80v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q37 0 73 4.5t72 14.5l-67 68q-20-3-39-5t-39-2q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32h240v80H160Zm400 40v-123l221-220q9-9 20-13t22-4q12 0 23 4.5t20 13.5l37 37q8 9 12.5 20t4.5 22q0 11-4 22.5T903-340L683-120H560Zm300-263-37-37 37 37ZM620-180h38l121-122-18-19-19-18-122 121v38Zm141-141-19-18 37 37-18-19ZM480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47Zm0-80q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Z"/>
                                                    </svg>
                                                </button>
                                            </>
                                        
                                            } */}
                                            {!(details.length >= 1) &&  
                                            <>
                                                <button onClick={handleChangeCustomer} className="text-blue-500 p-2 hover:bg-gray-200 rounded-full -mt-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className="w-7 h-7" fill="currentColor">
                                                        <path d="M480-240Zm-320 80v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q37 0 73 4.5t72 14.5l-67 68q-20-3-39-5t-39-2q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32h240v80H160Zm400 40v-123l221-220q9-9 20-13t22-4q12 0 23 4.5t20 13.5l37 37q8 9 12.5 20t4.5 22q0 11-4 22.5T903-340L683-120H560Zm300-263-37-37 37 37ZM620-180h38l121-122-18-19-19-18-122 121v38Zm141-141-19-18 37 37-18-19ZM480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47Zm0-80q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Z"/>
                                                    </svg>
                                                </button>
                                            </>
                                        
                                            }
                                        </div>
                                    </div>
                                    
                                    <div className="flex flex-col">
                                        <h4 className="text-base w-full italic font-semibold leading-relaxed text-blue-500">
                                            Kategori
                                        </h4>
                                        <div className="flex flex-row w-full justify-between items-center mt-1">
                                            <div className={`relative ${details.length >= 1 ? (displayView ? "w-[100%]" :  "w-[85%]" ) : "w-[100%]"}`} ref={dropdownRef}>
                                                {/* Tombol utama */}
                                                <button
                                                    disabled={details.length >= 1}
                                                    id="dropdownSearchButton"
                                                    onClick={toggleDropdown}
                                                    className={` border-0 border-b-2  text-gray-900 text-sm font-bold focus:ring-0 w-full px-2.5 py-3 inline-flex items-center justify-between ${details.length >= 1 ?  (updateOrder || displayView ? null : "cursor-not-allowed bg-gray-50 border-gray-600") : "bg-blue-50 border-[#3090FF]"}`}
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
                                                        <li key={item.keterangan}>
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

                                            {updateOrder || displayView ?  
                                            null
                                            :
                                            <>
                                                {
                                                    details.length >= 1 ?
                                                    <button className="text-blue-500 p-2 hover:bg-gray-200 rounded-full">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"className="w-7 h-7" fill="currentColor"><path d="M440-520v-280h440v280H440ZM80-160v-280h400v280H80Zm0-360v-280h280v280H80Zm440-80h280v-120H520v120ZM160-240h240v-120H160v120Zm0-360h120v-120H160v120Zm360 0ZM400-360ZM280-600ZM560-80v-123l221-220q9-9 20-13t22-4q12 0 23 4.5t20 13.5l37 37q9 9 13 20t4 22q0 11-4 22.5T903-300L683-80H560Zm300-263-37-37 37 37ZM620-140h38l121-122-18-19-19-18-122 121v38Zm141-141-19-18 37 37-18-19Z"/></svg>
                                                    </button>
                                                    :
                                                    null
                                                }
                                            </>
                                        
                                            }
                                        </div>
                                    </div>
                                </>
                            )}
                            <div className="w-full mt-1 pt-2">
                                { displayView || updateOrder ? 
                                    null
                                    :
                                    <>
                                        <button onClick={() => handleShowAdd()} disabled={selected == "Pilih Kategori"} className={`block text-white font-semibold w-full  focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg text-sm px-5 py-2.5 text-center ${selected == "Pilih Kategori" ? "bg-gray-300 cursor-not-allowed" : "bg-blue-700 hover:bg-blue-800 "}`} type="button">
                                            Tambah Item
                                        </button>
                                    </>
                                }
                            </div>
                        </div>

                         <div className="w-full border-t-1 border-gray-300 pb-2 h-full overflow-y-auto">
                            {
                                details.map((detail) => (
                                    <div className="flex flex-col px-5 h-fit bg-white py-2 border-b-1 border-gray-300 items-center  hover:bg-gray-100 justify-between" >
                                        <div className="w-full flex flex-col items-start justify-center gap-0.5">
                                            <h3 className="font-bold italic text-base text-gray-600">{detail.nama_barang}</h3>
                                            <div className="flex flex-col w-full">
                                                

                                                <div className="w-full flex flex-row">
                                                    <div className="w-2/3">
                                                        <h3 className="font-bold text-sm w-full text-gray-600">
                                                           {detail?.jumlah}  x  {detail?.harga.toLocaleString()}
                                                        </h3>
                                                    </div>
                                                    <div className="w-1/3">
                                                        <h3 className="font-bold text-sm w-full text-gray-600">
                                                            <span className="text-blue-600">Rp. {(detail?.total).toLocaleString()}</span>
                                                        </h3>
                                                    </div>
                                                </div>

                                                {
                                                    (detail.disc_per >= 1 || detail.jumlahbns >= 1) && 
                                                    <>
                                                        <div className="w-full flex flex-row">
                                                            {
                                                                detail.disc_per >= 1 && 
                                                                <>
                                                                    <div className="w-1/3">
                                                                        <h3 className="font-bold text-sm w-full text-gray-600">
                                                                            Diskon ( <span className="text-blue-500">{detail?.disc_per?.toLocaleString()}%</span>) 
                                                                        </h3>
                                                                    </div>
                                                                </>
                                                            }
                                                            {
                                                                detail.jumlahbns >= 1 && 
                                                                <>
                                                                    <div className="w-2/3">
                                                                        <h3 className="font-bold text-sm w-full text-gray-600">
                                                                            Bonus Qty ( <span className="text-blue-500">{(detail.jumlahbns).toLocaleString()}</span>)
                                                                        </h3>
                                                                    </div>
                                                                </>
                                                            }
                                                        </div>
                                                    </>
                                                }

                                                
                                            </div>
                                        </div>
                                        { !displayView &&
                                            <div className="w-full flex flex-row items-center h-full mt-2 justify-between gap-3">
                                                <button onClick={() => handleEditAddQty(detail)} className=" bg-yellow-500 py-1 w-1/2 text-sm rounded-sm text-center text-white hover:bg-yellow-600 ">
                                                    Edit
                                                </button>
                                                <button onClick={() => removeDetail(detail)} className=" bg-red-500 rounded-sm py-1 text-sm w-1/2 text-center text-white hover:bg-red-600 ">
                                                    Hapus
                                                </button>
                                            </div>
                                        }
                                    </div>
                                ))
                            }
                        </div>

                        <div className="w-full bg-blue-200 px-5 py-2 sticky bottom-0">
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-row">
                                    <div className="w-1/2 flex flex-row justify-between">
                                        <h4 className=" text-sm font-semibold truncate leading-relaxed text-blue-600">
                                            Total
                                        </h4>
                                    </div>
                                    <div className="w-1/2 flex flex-row justify-between">
                                        <h4 className=" text-sm font-semibold truncate leading-relaxed text-blue-600">
                                            Rp. {details.reduce((acc, item) => acc + item.total, 0).toLocaleString()}
                                        </h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center h-[3rem] border-gray-200 rounded-b dark:border-gray-600">
                        {displayView ? 
                            <>
                                <button data-modal-hide="static-modal" type="button" className="w-full h-full text-sm font-medium text-white focus:outline-none bg-red-600 hover:bg-red-700 hover:text-white focus:z-10 focus:ring-4 focus:ring-gray-100" onClick={() => newOrder()}>Tutup</button>
                            </>
                            :
                            <>
                                <button data-modal-hide="static-modal" type="button" className="w-1/2 h-full text-sm font-medium text-white focus:outline-none bg-red-600 hover:bg-red-700 hover:text-white focus:z-10 focus:ring-4 focus:ring-gray-100" onClick={() => newOrder()}>Batal</button>
                                <button type="button" onClick={() => createSalesOrder()} className={`w-1/2 h-full font-medium text-sm text-center ${ details.length >= 1 ? "bg-green-500 hover:bg-green-600 text-white" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`} disabled={ details.length >= 1 ? false : true } >Simpan</button>
                            </>
                        }
                    </div>
                </div>
            
                
                {addItem === true ? (
                    <div className="absolute z-10 top-0 left-0 flex flex-col gap-2.5 border-x border-gray-100 w-full px-2 py-2 bg-white h-[100%]">
                        <div className="w-full py-2 flex flex-row justify-between items-center">
                            <h4 className="text-base italic font-semibold text-blue-500">
                                Pilih Barang
                            </h4>
                            <button onClick={() => setAddItem(false)} className="text-xl rounded-2xl flex justify-center items-center font-bold text-red-500">
                                X
                            </button>
                        </div>
                        <div className="relative w-full">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                                </svg>
                            </div>
                            <input type="text" id="voice-search" className="bg-[#3090FF20] text-gray-500 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 pe-[3rem] p-2.5 focus:outline-0" value={searchPel} onChange={handleChangePel} placeholder="Cari Barang..." required />
                            <button type="button" className="absolute inset-y-0 end-0 flex items-center pe-3">
                                <div className="p-0.5 bg-gray-400 hover:bg-gray-300 rounded-full text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor">
                                        <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                                    </svg>
                                </div>
                            </button>
                        </div>
                        <div id="accordion-arrow-icon" className="overflow-y-auto h-[100%]" data-accordion="open">
                            {
                                listBarang.filter(barang => !details.some(nota => nota.kode_barang === barang.no_stock)).map((data) => (
                                    <>
                                        {
                                            listData.length >= 0 ?
                                            <h2 key={data.no_stock} id={`#accordion-arrow-icon-heading-${data.nm_stock}`}>
                                                <div className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border-b border-b-gray-200">
                                                    <div className="flex w-full flex-col gap-2 py-3">
                                                        <div className="w-full flex flex-col">
                                                            <h3 className="font-extrabold text-base text-gray-800 -mt-1.5">{data.nm_stock}</h3>
                                                            <h3 className="font-extrabold text-sm text-blue-500">{data.no_stock}</h3>
                                                        </div>
                                                        <div className="flex flex-row">
                                                            <div className="flex w-[85%] flex-row gap-2 bg-blue-100 rounded-sm p-2">
                                                                <div className="w-[50%] text-gray-600">
                                                                    <h3 className="italic font-bold text-xs">Harga :</h3>
                                                                    <h2 className="font-bold text-xs">Rp. {Number(data.hrg_JualA).toLocaleString()}</h2>
                                                                </div>
                                                                <div className="w-[50%] flex flex-col justify-end">
                                                                    <h3 className="italic font-bold text-xs text-[#3090FF]">Stok</h3>
                                                                    <h2 className="font-bold text-xs text-[#3090FF]">{Number(data.saldo).toLocaleString()} {data.sat}</h2>
                                                                </div>
                                                            </div>
                                                            <div className="flex justify-center align-center w-[15%]">
                                                                <button type="button" onClick={() => handleShowAddQty(data)} className="p-2 text-blue-600">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M440-600v-120H320v-80h120v-120h80v120h120v80H520v120h-80ZM280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM40-800v-80h131l170 360h280l156-280h91L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68.5-39t-1.5-79l54-98-144-304H40Z"/></svg>
                                                                </button>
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
                        </div>
                    </div>
                ) : null} 

                {addItemQty === true ? (
                    <div className="absolute z-20 top-0 right-0 left-0 flex justify-center items-center w-full bg-[#59595995] h-[100%]">
                        <div className="relative w-[80%] h-[70%] m-auto">
                            <div className="relative h-full bg-white flex flex-col justify-between shadow-sm">
                                <div className="flex h-[15%] flex-row items-center justify-between p-4 md:p-5 border-b rounded-t border-gray-200">
                                    <h3 className="text-xl font-bold text-blue-500 truncate w-[80%]">
                                        {newDetail.kode_barang + " - " + newDetail.nama_barang}
                                    </h3>
                                    <button onClick={() => setAddItemQty(false)} className="text-xl rounded-2xl flex justify-center items-center font-bold text-red-500">
                                        X
                                    </button>
                                </div>
                                <div className="h-[100%] flex flex-col w-full">
                                    <div className="flex w-[100%] h-full flex-col gap-4 rounded-sm py-3 px-5">
                                        <div className="w-[100%] text-gray-600 flex flex-row justify-center">
                                            <h3 className="italic w-1/2 flex items-center font-bold text-xs">Qty :</h3>
                                            <input onClick={(e) => e.target.select()} type="number" min={1} value={qty} onChange={(e) => countTotal(e)} className="w-1/2 appearance-none px-3 py-1 style-rtl text-start focus:outline-0 border-2 border-gray-200 "/>
                                        </div>
                                        <div className="w-[100%] text-gray-600 flex flex-row">
                                            <h3 className="italic w-1/2 font-bold text-xs">Harga :</h3>
                                            <h2 className="font-bold w-1/2 text-end text-xs">Rp. {(newDetail?.harga).toLocaleString()}</h2>
                                        </div>
                                        <div className="w-[100%] flex flex-row ">
                                            <h3 className="italic w-1/2 font-bold text-xs text-[#3090FF]">Dpp :</h3>
                                            <h2 className="font-bold w-1/2 text-xs text-end text-[#3090FF]">Rp. {(newDetail?.dpp).toLocaleString()}</h2>
                                        </div>
                                        <div className="w-[100%] text-gray-600 flex flex-row justify-center">
                                            <h3 className="italic w-1/2 flex items-center font-bold text-xs">Diskon : % </h3>
                                            <input onClick={(e) => e.target.select()} type="number" min={0} max={100}  value={disPer} onChange={(e) => countDisc(e, "%")} className="w-1/2 appearance-none px-3 py-1 style-rtl text-start focus:outline-0 border-2 border-gray-200 "/>
                                        </div>
                                        <div className="w-[100%] text-gray-600 flex flex-row justify-center">
                                            <h3 className="italic w-1/2 flex items-center font-bold text-xs">Bunus Qty : </h3>
                                            <input onClick={(e) => e.target.select()} type="number" min={0} value={disRp} onChange={(e) => countDisc(e, "Rp")} className="w-1/2 appearance-none style-rtl px-3 py-1 text-start focus:outline-0 border-2 border-gray-200 "/>
                                        </div>
                                    </div>
                                    <div className="w-[100%] h-[4rem] py-2 px-5 flex flex-row justify-center items-center bg-blue-100">
                                        <h3 className="italic w-1/3 font-bold text-base text-[#3090FF]">Total :</h3>
                                        <h2 className="font-bold w-2/3 text-base text-end text-[#3090FF]">Rp. {(newDetail?.total).toLocaleString()}</h2>
                                    </div>
                                </div>
                                {
                                    statusEdit ? 
                                    <>
                                        <div className="flex items-center flex-row h-[4rem] border-gray-200 rounded-b dark:border-gray-600">
                                            <button data-modal-hide="static-modal" type="button" onClick={() => setAddItemQty(false)} className={"w-[50%] h-full font-medium text-sm py-3 text-center bg-red-500 hover:bg-red-600 text-white"}>Batal</button>
                                            <button data-modal-hide="static-modal" type="button" onClick={() => handleEdit(newDetail)} className={"w-[50%] h-full font-medium py-3 text-sm text-center bg-green-500 hover:bg-green-600 text-white"} >Simpan</button>
                                        </div>
                                    </>
                                    :
                                    <>
                                        <div className="flex items-center h-[4rem] border-gray-200 rounded-b dark:border-gray-600">
                                            <button data-modal-hide="static-modal" type="button" onClick={() => addDetail()} className={`w-full h-full font-medium text-sm py-3 text-center ${ newDetail.jumlah >= 0 ? "bg-green-500 hover:bg-green-600 text-white" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`} disabled={ newDetail.jumlah >= 0 ? false : true } >Tambah Barang</button>
                                        </div>
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                ) : null} 
            
            </div>
        </div>
        


        
        <div id="static-modal-detil" data-modal-backdrop="static" tabIndex="-1" aria-hidden="true" className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[80] justify-center items-center w-full md:inset-0 h-full bg-[#59595995]">
            <div className="relative p-0 w-full md:w-[30rem] lg:w-[32rem] lg:py-10 md:py-5 h-full max-h-screen">
                <div className="relative h-full bg-white flex flex-col shadow-sm">
                    <div className="flex gap-4 items-center justify-start p-4 md:p-5 border-b rounded-t bg-green-500 border-gray-200">
                        <svg xmlns="http://www.w3.org/2000/svg" className="text-xl w-[25px] h-[25px] text-white" viewBox="0 -960 960 960" fill="currentColor">
                            <path d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/>
                        </svg>
                        <h3 className="text-xl font-bold text-white">
                            {selectSO?.no_bukti}
                        </h3>
                    </div>

                    <div className="space-y-1 h-full overflow-y-auto relative flex flex-col">

                        <div className="px-4 pt-3">
                            <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                Nama - Kode Pelanggan
                            </h4>
                            <div className="flex flex-row justify-between items-center -mt-2">
                                <div className="w-100">
                                    <h4 className="text-base font-semibold truncate leading-relaxed text-gray-800">
                                        {selectSO?.nama_cust} - {selectSO?.kode_cust}
                                    </h4>
                                </div>
                            </div>
                        </div>

                        <div className="px-4 pb-3 border-b-1 border-gray-300">
                            <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                Kategori
                            </h4>
                            <button
                                disabled={true} id="dropdownSearchButton" className={` border-0 border-b-2  text-gray-900 text-sm font-bold focus:ring-0 w-full px-2.5 py-3 inline-flex items-center justify-between cursor-not-allowed bg-gray-50 border-gray-600"}`} type="button">
                                {selectSO?.kategori}
                            </button>
                        </div>


                         <div className="w-full pb-2 h-full overflow-y-auto">

                            {
                                selectDetilSO?.map((detail) => (
                                    <div className="flex flex-col px-5 h-fit bg-white pb-2 border-b-1 border-gray-300 items-center  hover:bg-gray-100 justify-between" >
                                        <div className="w-full flex flex-col items-start justify-center gap-0.5">
                                            <h3 className="font-bold italic text-base text-gray-600">{detail.NM_STOCK}</h3>
                                            <h3 className="font-bold italic text-sm text-blue-500">{detail.NO_STOCK}</h3>
                                            <div className="flex flex-col w-full">
                                                <div className="w-full flex flex-row">
                                                    <div className="w-1/2">
                                                        <h3 className="font-bold text-sm w-full text-gray-600">
                                                           {Number(detail?.QTY).toLocaleString()}  x  {Number (detail?.HARGA).toLocaleString()}
                                                        </h3>
                                                    </div>
                                                    <div className="w-1/2">
                                                        <h3 className="font-bold text-sm w-full text-gray-600">
                                                            <span className="text-blue-600">Rp. {Number (detail?.JUMLAH).toLocaleString()}</span> 
                                                        </h3>
                                                    </div>
                                                </div>

                                                {
                                                    (Number(detail.DISC1) >= 1 || Number(detail.qty_bonus) >= 1) && 
                                                    <>
                                                        <div className="w-full flex flex-row">
                                                            
                                                            {
                                                                Number(detail.DISC1) >= 1 && 
                                                                <>
                                                                    <div className="w-1/2">
                                                                        <h3 className="font-bold text-sm w-full text-gray-600">
                                                                            Diskon ( <span className="text-blue-500">{Number(detail?.DISC1)?.toLocaleString()}%</span>) 
                                                                        </h3>
                                                                    </div>
                                                                </>
                                                            }

                                                            {
                                                                Number(detail.qty_bonus) >= 1 && 
                                                                <>
                                                                    <div className="w-1/2">
                                                                        <h3 className="font-bold text-sm w-full text-gray-600">
                                                                            Bonus ( <span className="text-blue-500">{Number(detail.qty_bonus).toLocaleString()}</span>)
                                                                        </h3>
                                                                    </div>
                                                                </>
                                                            }
                                                        </div>
                                                    </>
                                                }

                                                <div className="w-full flex flex-row">
                                                    <div className="w-1/2">
                                                        <h3 className="font-bold text-sm w-full text-green-500">
                                                           Terkirim = {(Number (listDataSisaSo?.details?.find(x => x.no_bukti == selectSO?.no_bukti && x.NO_STOCK == detail.no_stock)?.qtyJual) ?? 0).toLocaleString()}
                                                        </h3>
                                                    </div>
                                                    <div className="w-1/2">
                                                        <h3 className="font-bold text-sm w-full text-red-500">
                                                           Sisa = {(Number(listDataSisaSo?.details?.find(x => x.no_bukti == selectSO?.no_bukti && x.no_stock == detail.NO_STOCK)?.sisa) ?? 0).toLocaleString()}
                                                        </h3>
                                                    </div>
                                                </div>

                                                
                                            </div>
                                        </div>
                                        {/* { selectSO.allowedit &&
                                            <div className="w-full flex flex-row items-center h-full mt-2 justify-between gap-3">
                                                <button onClick={() => handleEditAddQty(detail)} className=" bg-yellow-500 py-1 w-1/2 text-sm rounded-sm text-center text-white hover:bg-yellow-600 ">
                                                    Edit
                                                </button>
                                                <button onClick={() => removeDetail(detail)} className=" bg-red-500 rounded-sm py-1 text-sm w-1/2 text-center text-white hover:bg-red-600 ">
                                                    Hapus
                                                </button>
                                            </div>
                                        } */}
                                    </div>
                                ))
                            }

                            { !(selectDetilSO.length >= 1) &&
                                <div className="text-center mt-4 mb-5">
                                     <p>🔄 Memuat data...</p>
                                </div>
                            }

                        </div>
                        
                        <div className="w-full bg-blue-200 px-5 py-2 sticky bottom-0">
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-row">
                                    <div className="w-1/2 flex flex-row justify-between">
                                        <h4 className=" text-sm font-semibold truncate leading-relaxed text-blue-600">
                                            Total
                                        </h4>
                                    </div>
                                    <div className="w-1/2 flex flex-row justify-between">
                                        <h4 className=" text-sm font-semibold truncate leading-relaxed text-blue-600">
                                            Rp. {Number (selectSO?.head_nilai_so).toLocaleString()}
                                        </h4>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="flex items-center h-[3rem] border-gray-200 rounded-b dark:border-gray-600">
                        <button data-modal-hide="static-modal-detil" type="button" className="w-full h-full text-sm font-medium text-white focus:outline-none bg-red-600 hover:bg-red-700 hover:text-white focus:z-10 focus:ring-4 focus:ring-gray-100" onClick={() => setDetilNota([])}>Tutup</button>
                    </div>
                </div>
            </div>
        </div>

    </> 
    
    )
}

Order.layout = page => <Layout children={page} title="Sales Order" />

export default Order 