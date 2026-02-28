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

    const fetchData = async (value) => {
        try {
            const res = await axios.get("/customers", {
                params: { search: value }
            });
            
            setCustomer(res.data);

            const req = await axios.get("/master-customers", );
            
            setMasterCustomer(req.data);
        } 
        catch (err) {
            console.error("Gagal load data:", err);
        }
    };

    const fetchDataBarang = async (value) => {
        try {
            const res = await axios.get("/master-barang", {
                params: { search: value }
            });
            
            setBarang(res.data);
        } 
        catch (err) {
            console.error("Gagal load data:", err);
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


        } 
        catch (err) {
            console.error("Gagal load data:", err);
        }
    };

    const updateDetailOrder = async () => {
        try {
            const res = await axios.post("/updateDetail", {
                details: details,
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

    

    const [responStatus, setResponStatus] = useState();
    const [search, setSearch] = useState("");
    const [idDetil, setIdDetil] = useState(1);
    const [qty, setQty] = useState(1);
    const [disPer, setdisPer] = useState(0);
    const [disRp, setdisRp] = useState(0);
    const [listBarang, setBarang] = useState([]);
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
    
    useEffect(() => {
        fetchData("");
    }, []);

    useEffect(() => {
        if (listData.length > 0) {
            initFlowbite();
        }
    }, [listData]);

    const [orderHeader, setOrderHeader] = useState({
        ID_CUST: "",
        NM_CUST: "",
        tgl_order: new Date().toISOString().split("T")[0],
        divisi: "Kosmetik",
        kode_divisi: "KTG105",
    });

    const handleSelectCustomer = (customer) => {
        setOrderHeader((prev) => ({
        ...prev,
        ID_CUST: customer.ID_CUST,
        NM_CUST: customer.NM_CUST,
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
                disc_rp: data1,
                total: ((newDetail.dpp - (newDetail.dpp * (newDetail.disc_per/100))) -  data1),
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
        total: 0,
    });

    const handleShowAdd = () => {
        fetchDataBarang("")
        setAddItem(true);
    };

    const handleShowAddQty = (value) => {
        setItemSelect(value);
        setStatusEdit(false);
        setQty(1);
        setdisRp(0);
        setdisPer(0);
        setNewDetail
        ({
            id_detail: value.kode_barang + "-" + idDetil.toString(),
            kode_barang : value.kode_barang,
            nama_barang : value.nama_barang,
            jumlah: 1,
            harga: value.harga_satuan,
            dpp: (1*value.harga_satuan),
            disc_per: 0,
            disc_rp: 0,
            total: (1*value.harga_satuan),
        }) 
        setAddItemQty(true);
    };

    const handleEditAddQty = (value) => {
        setStatusEdit(true);
        setNewDetail(value);
        setQty(value.jumlah);
        setdisRp(value.disc_rp);
        setdisPer(value.disc_per);
        setAddItemQty(true);
    };

    const handleChangePel = (e) => {
        const value = e.target.value;
        setSearchPel(value);

        if (typingTimeout) {
            clearTimeout(typingTimeout);
        }

        setTypingTimeout(
            setTimeout(() => {
                fetchDataPel(value);
            }, 500)
        );
    };

    const handleChangeSearch = (e) => {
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
        
    const newOrder = () => {
        setDetails([]);
        setOrderHeader({
            ID_CUST: "",
            NM_CUST: "",
            tgl_order: new Date().toISOString().split("T")[0],
            divisi: "Kosmetik",
            kode_divisi: "KTG105",
        });
        setdisplayView(false);
    };

    // const handleAddDetail = () => {
    //     setDetails([...details, { ...newDetail, dpp: newDetail.jumlah * newDetail.harga }]);
    //     setNewDetail({ kode_barang: "", jumlah: 1, harga: 0, dpp: 0 });
    // };

    return (
    <>        
        <div className="flex w-full flex-col px-3 gap-2 mt-1">
            <button id="openAddOrder" data-modal-target="static-modal" data-modal-toggle="static-modal" className="block text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" type="button">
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
                    <input type="text" id="voice-search" className="bg-[#3090FF20] text-gray-600 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 pe-[3rem] p-2.5 focus:outline-0" value={search} onChange={handleChangeSearch} placeholder="Cari Sisa Order" required />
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
                // listData.map((data) => (
                //     <>
                //         {
                //             data.orders.length >= 1 ?
                //             <h2 id={`#accordion-arrow-icon-heading-${data.no_id}`}>
                //                 <div className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border border-gray-200">
                //                     <div className="flex w-full flex-col gap-2 px-3 py-3">
                //                         <div className="w-full">
                //                             <h3 className="font-extrabold text-base text-gray-800 -mt-1.5">{data.NM_CUST}</h3>
                //                         </div>
                //                         <div className="flex flex-col gap-2">
                //                             {
                //                                 data.orders.map((order) => (
                //                                     <div onClick={() => showOrderHistori(order)} className="flex flex-row bg-white border-s-[#3090FF] border-s-2 px-2 py-5 hover:bg-[#3090FF20]" >
                //                                         <div className="w-[80%] flex flex-col items-start ps-1">
                //                                             <h3 className="font-bold text-xs text-[#3090FF]">{order.no_order + "  /  " + order.tgl_order}</h3>
                //                                         </div>
                //                                         <div className="w-[20%] flex items-center justify-end">
                //                                             <h3 className="font-bold text-xs text-[#1AC94E]">
                //                                                 Qty : {(order.details ?? []).reduce((acc, item) => acc + Number(item.jumlah), 0)}
                //                                             </h3>
                //                                         </div>
                //                                     </div>
                //                                 ))
                //                             }
                //                         </div>
                                        
                //                     </div>
                //                 </div>
                //             </h2>
                //             :
                //             null
                //         }
                //     </>
                //     ))
            }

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
                                <div className="absolute z-10 top-0 left-0 flex flex-col gap-2.5 border-x border-gray-100 w-full px-5 py-2 bg-white h-[138vw]">
                                    <h4 className="text-base italic font-semibold text-blue-500">
                                        Pilih Pelanggan
                                    </h4>
                                    <div className="relative w-full">
                                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                                            </svg>
                                        </div>
                                        <input type="text" id="voice-search" className="bg-[#3090FF20] text-gray-500 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 pe-[3rem] p-2.5 focus:outline-0" value={searchPel} onChange={handleChangePel} placeholder="Cari Pengguna..." required />
                                        <button type="button" className="absolute inset-y-0 end-0 flex items-center pe-3">
                                            <div className="p-0.5 bg-gray-400 hover:bg-gray-300 rounded-full text-white">
                                                <svg xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor">
                                                    <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                                                </svg>
                                            </div>
                                        </button>
                                    </div>
                                    <ul className="divide-y overflow-y-auto h-[120vw]">
                                        {
                                        listDataMaster.map((c) => (
                                        <li
                                            key={c.ID_CUST}
                                            className={`p-2 cursor-pointer hover:bg-gray-100 ${
                                                c.ID_CUST === orderHeader.NM_CUST
                                                ? "text-blue-500 font-semibold"
                                                : "text-gray-600"
                                            }`}
                                            onClick={() => handleSelectCustomer(c)}
                                        >
                                            {c.NM_CUST} - {c.ID_CUST}
                                        </li>
                                        ))
                                        
                                        }
                                    </ul>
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
                                            {updateOrder || displayView ?  
                                            null
                                            :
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
                                    <div className="flex flex-row">
                                        <div className="w-full">
                                            <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                                Divisi
                                            </h4>
                                            <h4 className="text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                                KOS - KOSMETIK
                                            </h4>
                                        </div>
                                    </div>
                                </>
                            )}
                            <div className="w-full mt-1 pt-2">
                                { displayView || updateOrder ? 
                                    null
                                    :
                                    <>
                                        <button onClick={() => handleShowAdd()} className="block text-white font-semibold bg-blue-700 w-full hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg text-sm px-5 py-2.5 text-center " type="button">
                                            Tambah Item
                                        </button>
                                    </>
                                }
                            </div>
                        </div>

                         <div className="w-full py-2 h-full overflow-y-auto">
                            {
                                details.map((detail) => (
                                    <div className="flex flex-row px-5 h-fit bg-white py-2 border-b-2 border-gray-300 items-center  hover:bg-gray-100 justify-between" >
                                        <div className="w-[75%] flex flex-col items-start justify-center gap-0.5">
                                            <h3 className="font-bold italic text-base text-gray-600">{detail.nama_barang}</h3>
                                            <div className="flex flex-row w-full gap-2">
                                                <h3 className="font-bold text-sm w-full text-gray-600">
                                                    {detail.jumlah}  x  {detail.harga.toLocaleString()} = <span className="text-blue-600">Rp. {detail.total.toLocaleString()}</span>
                                                </h3>
                                            </div>
                                        </div>
                                        <div className="w-[25%] flex flex-row items-center h-full justify-between gap-3">
                                            <button onClick={() => handleEditAddQty(detail)} className=" bg-yellow-500 p-2 rounded-sm text-white hover:bg-yellow-600 ">
                                                <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e8eaed"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>
                                            </button>
                                            <button onClick={() => removeDetail(detail)} className=" bg-red-500 rounded-sm p-2 text-white hover:bg-red-600 ">
                                                <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e8eaed"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                                            </button>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>

                        <div className="w-full bg-blue-200 p-2 sticky bottom-0">
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-row">
                                    <div className="w-6/12">
                                        <h4 className=" text-sm font-semibold truncate leading-relaxed text-gray-800">
                                            DPP = Rp. {details.reduce((acc, item) => acc + item.dpp, 0).toLocaleString()}
                                        </h4>
                                    </div>
                                    <div className="w-6/12">
                                        <h4 className=" text-sm font-semibold truncate leading-relaxed text-blue-600">
                                            Total = Rp. {details.reduce((acc, item) => acc + item.total, 0).toLocaleString()}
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
                    <div className="absolute z-10 top-0 left-0 flex flex-col gap-2.5 border-x border-gray-100 w-full px-5 py-2 bg-white h-[100%]">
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
                                listBarang.map((data) => (
                                    <>
                                        {
                                            listData.length >= 1 ?
                                            <h2 id={`#accordion-arrow-icon-heading-${data.kode_barang}`}>
                                                <div className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border-b border-b-gray-200">
                                                    <div className="flex w-full flex-col gap-2 py-3">
                                                        <div className="w-full">
                                                            <h3 className="font-extrabold text-base text-gray-800 -mt-1.5">{data.nama_barang}</h3>
                                                        </div>
                                                        <div className="flex flex-row">
                                                            <div className="flex w-[85%] flex-row gap-2 bg-blue-100 rounded-sm p-2">
                                                                <div className="w-[30%] text-gray-600 flex items-center">
                                                                    <h3 className="italic font-bold text-xs">{data.kode_barang}</h3>
                                                                </div>
                                                                <div className="w-[45%] text-gray-600">
                                                                    <h3 className="italic font-bold text-xs">Harga :</h3>
                                                                    <h2 className="font-bold text-xs">Rp. {(data.harga_satuan).toLocaleString()}</h2>
                                                                </div>
                                                                <div className="w-[25%] flex flex-col justify-end">
                                                                    <h3 className="italic font-bold text-xs text-[#3090FF]">Stok</h3>
                                                                    <h2 className="font-bold text-xs text-[#3090FF]">{30} {data.satuan}</h2>
                                                                </div>
                                                            </div>
                                                            <div className="flex justify-end align-center w-[15%]">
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
                                            <input type="number" min={1} value={qty} onChange={(e) => countTotal(e)} className="w-1/2 appearance-none px-3 py-1 style-rtl text-start focus:outline-0 border-2 border-gray-200 "/>
                                        </div>
                                        <div className="w-[100%] text-gray-600 flex flex-row">
                                            <h3 className="italic w-1/2 font-bold text-xs">Harga :</h3>
                                            <h2 className="font-bold w-1/2 text-end text-xs">Rp. {(newDetail.harga).toLocaleString()}</h2>
                                        </div>
                                        <div className="w-[100%] flex flex-row ">
                                            <h3 className="italic w-1/2 font-bold text-xs text-[#3090FF]">dpp :</h3>
                                            <h2 className="font-bold w-1/2 text-xs text-end text-[#3090FF]">Rp. {(newDetail.dpp).toLocaleString()}</h2>
                                        </div>
                                        <div className="w-[100%] text-gray-600 flex flex-row justify-center">
                                            <h3 className="italic w-1/2 flex items-center font-bold text-xs">Diskon : % </h3>
                                            <input type="number" min={0} max={100}  value={disPer} onChange={(e) => countDisc(e, "%")} className="w-1/2 appearance-none px-3 py-1 style-rtl text-start focus:outline-0 border-2 border-gray-200 "/>
                                        </div>
                                        <div className="w-[100%] text-gray-600 flex flex-row justify-center">
                                            <h3 className="italic w-1/2 flex items-center font-bold text-xs">Diskon : Rp. </h3>
                                            <input type="number" min={0} value={disRp} onChange={(e) => countDisc(e, "Rp")} className="w-1/2 appearance-none style-rtl px-3 py-1 text-start focus:outline-0 border-2 border-gray-200 "/>
                                        </div>
                                    </div>
                                    <div className="w-[100%] h-[4rem] py-3 px-5 flex flex-row bg-blue-100">
                                        <h3 className="italic w-1/3 font-bold text-xl text-[#3090FF]">Total :</h3>
                                        <h2 className="font-bold w-2/3 text-xl text-end text-[#3090FF]">Rp. {(newDetail.total).toLocaleString()}</h2>
                                    </div>
                                </div>
                                {
                                    statusEdit ? 
                                    <>
                                        <div className="flex items-center flex-row h-[4rem] border-gray-200 rounded-b dark:border-gray-600">
                                            <button data-modal-hide="static-modal" type="button" onClick={() => setAddItemQty(false)} className={"w-[50%] h-full font-medium text-sm text-center bg-red-500 hover:bg-red-600 text-white"}>Batal</button>
                                            <button data-modal-hide="static-modal" type="button" onClick={() => handleEdit(newDetail)} className={"w-[50%] h-full font-medium text-sm text-center bg-green-500 hover:bg-green-600 text-white"} >Simpan</button>
                                        </div>
                                    </>
                                    :
                                    <>
                                        <div className="flex items-center h-[4rem] border-gray-200 rounded-b dark:border-gray-600">
                                            <button data-modal-hide="static-modal" type="button" onClick={() => addDetail()} className={`w-full h-full font-medium text-sm text-center ${ newDetail.jumlah >= 0 ? "bg-green-500 hover:bg-green-600 text-white" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`} disabled={ newDetail.jumlah >= 0 ? false : true } >Tambah Barang</button>
                                        </div>
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                ) : null} 
            
            </div>
        </div>

    </> 
    
    )
}

Order.layout = page => <Layout children={page} title="Sales Order" />

export default Order 