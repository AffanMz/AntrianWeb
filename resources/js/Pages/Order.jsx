import { Link } from "@inertiajs/react";
import CodeBlock from "../Components/CodeBlocks"
import Layout from "../Layouts/Layout"
import { useEffect, useRef, useState } from "react";


const sections = [
    { id: "intro", title: "Introduction" },
    { id: "instal", title: "Installation" },
];

const listData = [
    { 
        no_id : 1,
        no_bukti : "000744/PJ/07/25",
        tgl_bukti : "21-07-2025",
        nama_cust : "Alfa Cosmetic - Bulak Banteng",
        lokasi : "Pasar Grosir Surabaya Lt.1 H/1 No.10-13 Surabaya Kota, Surabaya Kota",
        dpp : 5030422000,
        ppn : 5030422000,
        total : 5030422000,
        top : 2,
        details : [
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                tgl_bukti : "01-07-2025",
                jumlah : 4,
                harga : 30000,
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
        ]
    },
    {
        no_id : 2,
        no_bukti : "000745/PJ/07/25",
        tgl_bukti : "21-07-2025",
        nama_cust : "Alfa Cosmetic - Bulak Banteng",
        lokasi : "Pasar Grosir Surabaya Lt.1 H/1 No.10-13 Surabaya Kota, Surabaya Kota",
        dpp : 5030422000,
        ppn : 5030422000,
        total : 5030422000,
        top : 2,
        details : 
        [
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
        ]
    },
    { 
        no_id : 3,
        no_bukti : "000746/PJ/07/25",
        tgl_bukti : "21-07-2025",
        nama_cust : "Alfa Cosmetic - Bulak Banteng",
        lokasi : "Pasar Grosir Surabaya Lt.1 H/1 No.10-13 Surabaya Kota, Surabaya Kota",
        dpp : 5030422000,
        ppn : 5030422000,
        total : 5030422000,
        top : 2,
        details : 
        [
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
        ]
    },
    {
        no_id : 4,
        no_bukti : "000747/PJ/07/25",
        tgl_bukti : "21-07-2025",
        nama_cust : "Alfa Cosmetic - Bulak Banteng",
        lokasi : "Pasar Grosir Surabaya Lt.1 H/1 No.10-13 Surabaya Kota, Surabaya Kota",
        dpp : 5030422000,
        ppn : 5030422000,
        total : 5030422000,
        top : 2,
        details : 
        [
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                jumlah : 4,
                harga : 30000,
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
        ]
    },
];

function Order({ nama })
{

    useEffect(() => {
        initFlowbite();
    }, []);

    return (
    <>        
        <div className="flex w-full flex-col px-3 gap-2 mt-1">
            <button data-modal-target="static-modal" data-modal-toggle="static-modal" className="block text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" type="button">
                Buat Order
            </button>
            <form className="flex items-center w-full">   
                <label for="voice-search" className="sr-only">Search</label>
                <div className="relative w-full">
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                        </svg>
                    </div>
                    <input type="text" id="voice-search" className="bg-[#3090FF20] text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 pe-[3rem] p-2.5  " placeholder="Cari Sisa Order" required />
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
            listData.map((data) => (
                <>
                    <h2 id={`#accordion-arrow-icon-heading-${data.no_id}`}>
                        <div className="flex items-end justify-between text-start w-full font-medium rtl:text-right text-gray-500 border border-gray-200">
                            <div className="flex w-full flex-col gap-2 px-3 py-3">
                                <div className="w-full">
                                    <h3 className="font-extrabold text-base text-gray-800 -mt-1.5">{data.nama_cust}</h3>
                                </div>
                                <div className="flex flex-col gap-2">
                                    {
                                        data.details.map((detail) => (
                                            <div className="flex flex-row bg-white border-s-[#3090FF] border-s-2 px-1 py-0.5 hover:bg-[#3090FF20]" >
                                                <div className="w-[80%] flex flex-col items-start ps-1">
                                                    <h3 className="font-bold italic text-xs text-gray-600">{detail.nama_barang}</h3>
                                                    <h3 className="font-bold text-xs text-[#3090FF]">{data.no_bukti}</h3>
                                                </div>
                                                <div className="w-[20%] flex items-center justify-center">
                                                    <h3 className="font-bold text-xs text-[#1AC94E]">Order : {data.details.length}</h3>
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>
                                
                            </div>
                        </div>
                    </h2>
                </>
                ))
            }

        </div>





        
        <div id="dropdownSearch" className="z-10 hidden bg-white rounded-lg shadow-sm w-60 dark:bg-gray-700">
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

        <div id="static-modal" data-modal-backdrop="static" tabindex="-1" aria-hidden="true" className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[80] justify-center items-center w-full md:inset-0 h-full bg-[#59595995]">
            <div className="relative p-4 w-full h-full max-h-screen">
                <div className="relative h-full bg-white rounded-lg flex flex-col shadow-sm dark:bg-gray-700">
                    <div className="flex items-center justify-center p-4 md:p-5 border-b rounded-t dark:border-gray-600 border-gray-200">
                        <h3 className="text-xl font-bold text-blue-500">
                            Buat Order
                        </h3>
                    </div>
                    <div className="space-y-1 h-full overflow-y-auto">
                        <div className="px-4 py-2">
                            <div>
                                <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                    Nama - Kode Pelanggan
                                </h4>
                                <div className="flex flex-row justify-between items-center -mt-2">
                                    <div className="w-[85%]">
                                        <h4 className="text-base font-semibold truncate leading-relaxed text-gray-800">
                                            Affan Maulana Z - 20045
                                        </h4>
                                    </div>
                                    <button className="text-blue-500 -mt-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className="w-7 h-7" fill="currentColor">
                                            <path d="M480-240Zm-320 80v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q37 0 73 4.5t72 14.5l-67 68q-20-3-39-5t-39-2q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32h240v80H160Zm400 40v-123l221-220q9-9 20-13t22-4q12 0 23 4.5t20 13.5l37 37q8 9 12.5 20t4.5 22q0 11-4 22.5T903-340L683-120H560Zm300-263-37-37 37 37ZM620-180h38l121-122-18-19-19-18-122 121v38Zm141-141-19-18 37 37-18-19ZM480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47Zm0-80q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Z"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-row">
                                <div className="w-1/2">
                                    <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                        Tanggal / Waktu
                                    </h4>
                                    <h4 className="text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                        {new Date().toISOString().split('T')[0]}
                                    </h4>
                                </div>
                                <div className="w-1/2">
                                    <h4 className="text-base italic font-semibold leading-relaxed text-blue-500">
                                        Salesman
                                    </h4>
                                    <h4 className="text-base font-semibold truncate -mt-2 leading-relaxed text-gray-800">
                                        Ahmad Barizi
                                    </h4>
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
                        </div>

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
                                            32.000.000,34
                                        </h4>
                                    </div>
                                </div>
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
                                            32.000.000,34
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
                                            32.000.000,34
                                        </h4>
                                    </div>
                                </div>
                            
                            </div>
                        </div>

                        <div className="w-full px-4 pt-2">
                            <button className="block text-white font-semibold bg-blue-700 w-full hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg text-sm px-5 py-2.5 text-center " type="button">
                                Tambah Item
                            </button>
                        </div>

                         <div className="w-full py-2">
                            {
                                listData[0].details.map((detail) => (
                                    <div className="flex flex-row px-5 bg-white py-2 border-b-2 border-gray-300 items-center  hover:bg-gray-100 justify-center" >
                                        <div className="w-[80%] flex flex-col items-start gap-0.5">
                                            <h3 className="font-bold italic text-xs text-gray-600">{detail.nama_barang}</h3>
                                            <div className="flex flex-row w-full gap-2">
                                                <h3 className="font-bold text-xs w-1/3 text-gray-600">{detail.jumlah}  x  {detail.harga}</h3>
                                                <h3 className="font-bold text-xs w-2/3 text-[#3090FF]"> = Rp. {detail.total}</h3>
                                            </div>
                                        </div>
                                        <div className="w-[20%] flex flex-row items-center justify-end gap-1">
                                            <button className=" bg-yellow-500 rounded-full text-white hover:bg-yellow-600 ">
                                                E
                                            </button>
                                            <button className=" bg-red-500 rounded-full text-white hover:bg-red-600 ">
                                                D
                                            </button>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                    <div className="flex items-center h-[3rem] border-t border-gray-200 rounded-b dark:border-gray-600">
                        <button data-modal-hide="static-modal" type="button" className="w-1/2 h-full text-sm font-medium text-white focus:outline-none bg-red-600 rounded-bl-lg hover:bg-red-700 hover:text-white focus:z-10 focus:ring-4 focus:ring-gray-100">Batal</button>
                        <button data-modal-hide="static-modal" type="button" className="text-white w-1/2 h-full bg-green-500 hover:bg-green-600 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-br-lg text-sm text-center">Simpan</button>
                    </div>
                </div>
            </div>
        </div>

    </> 
    
    )
}

Order.layout = page => <Layout children={page} title="Sales Order" />

export default Order 