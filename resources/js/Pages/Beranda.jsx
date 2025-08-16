import CodeBlock from "../Components/CodeBlocks"
import Layout from "../Layouts/Layout"
import { useEffect, useRef, useState } from "react";

const sections = [
    { id: "intro", title: "Introduction" },
    { id: "instal", title: "Installation" },
];

const listData = [
    { 
        no_bukti : "000744/PJ/07/25",
        tgl_bukti : "21-07-2025",
        nama_cust : "Alfa Cosmetic - Bulak Banteng",
        lokasi : "Pasar Grosir Surabaya Lt.1 H/1 No.10-13 Surabaya Kota, Surabaya Kota",
        dpp : 5030422000,
        ppn : 5030422000,
        total : 5030422000,
    },
    { 
        no_bukti : "000744/PJ/07/25",
        tgl_bukti : "21-07-2025",
        nama_cust : "Alfa Cosmetic - Bulak Banteng",
        lokasi : "Pasar Grosir Surabaya Lt.1 H/1 No.10-13 Surabaya Kota, Surabaya Kota",
        dpp : 5030422000,
        ppn : 5030422000,
        total : 5030422000,
    },
    { 
        no_bukti : "000744/PJ/07/25",
        tgl_bukti : "21-07-2025",
        nama_cust : "Alfa Cosmetic - Bulak Banteng",
        lokasi : "Pasar Grosir Surabaya Lt.1 H/1 No.10-13 Surabaya Kota, Surabaya Kota",
        dpp : 5030422000,
        ppn : 5030422000,
        total : 5030422000,
    },
    { 
        no_bukti : "000744/PJ/07/25",
        tgl_bukti : "21-07-2025",
        nama_cust : "Alfa Cosmetic - Bulak Banteng",
        lokasi : "Pasar Grosir Surabaya Lt.1 H/1 No.10-13 Surabaya Kota, Surabaya Kota",
        dpp : 5030422000,
        ppn : 5030422000,
        total : 5030422000,
    },
];

function Beranda({ title }) {

    useEffect(() => {
        initFlowbite();
    }, []);

    const sampleCode = `
    function greet(name) {
        return "Hello, " + name;
    }
    console.log(greet("World"));`

    return (
    <>        
        <div className="flex w-full  px-3  gap-2">
            <h2 className=" text-xl max-w-[60%] truncate font-extrabold text-[#3090FF]">Affan Maulana Zulakarnain</h2>
            <h2 className=" text-xl font-extrabold text-[#3090FF]"> - K001</h2>
        </div>
        <div className="flex w-full flex-row  px-3  gap-2">
            <div className="w-[84%]">
                <div id="date-range-picker" date-rangepicker className="flex items-center">
                    <div className="relative w-full">
                        <input id="datepicker-range-start" value={new Date().toISOString().split('T')[0]} name="start" type="date" className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 block w-full px-2.5 py-3"/>
                    </div>
                    <span className="mx-2 text-[#3090FF] italic font-bold">sd</span>
                    <div className="relative w-full">
                        <input id="datepicker-range-end" value={new Date().toISOString().split('T')[0]} name="end"  type="date" className="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 block w-full px-2.5 py-3"/>
                    </div>
                </div>
            </div>
            <div className="w-[16%]">
                <button className="bg-[#3090FF] w-full h-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M480-160q-134 0-227-93t-93-227q0-134 93-227t227-93q69 0 132 28.5T720-690v-110h80v280H520v-80h168q-32-56-87.5-88T480-720q-100 0-170 70t-70 170q0 100 70 170t170 70q77 0 139-44t87-116h84q-28 106-114 173t-196 67Z"/></svg>
                </button>
            </div>
        </div>

        <div className="flex w-full flex-col px-3 gap-2">
            <div className="w-full">
                <button id="dropdownSearchButton" data-dropdown-toggle="dropdownSearch" data-dropdown-placement="bottom" class="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 w-full px-2.5 py-3 inline-flex items-center justify-between" type="button">
                    Pilih Divisi
                    <svg class="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
                    </svg>
                </button>
            </div>
            <div className="w-full">
                <button id="dropdownSearchSalesButton" data-dropdown-toggle="dropdownSearchSales" data-dropdown-placement="bottom" class="bg-blue-50 border-0 border-b-2 border-[#3090FF] text-gray-900 text-xs font-bold rounded-t-lg focus:ring-0 w-full px-2.5 py-3 inline-flex items-center justify-between" type="button">
                    Pilih Salesman
                    <svg class="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
                    </svg>
                </button>
            </div>
        </div>

        <div className="flex w-full flex-row gap-3 border-t-2 border-t-gray-400 px-3 py-4 mt-1 bg-gray-100">
            <div className="w-1/3">
                <h3 className="italic font-bold text-sm">DPP :</h3>
                <h2 className="font-bold text-sm">50,304,220.00</h2>
            </div>
            <div className="w-1/3">
                <h3 className="italic font-bold text-sm">PPN :</h3>
                <h2 className="font-bold text-sm">50,304,220.00</h2>
            </div>
            <div className="w-1/3">
                <h3 className="italic font-bold text-sm text-[#3090FF]">Total Rp:</h3>
                <h2 className="font-bold text-sm text-[#3090FF]">50,304,220.00</h2>
            </div>
        </div>


        {
            listData.map((data) => (
                <div className="flex w-full flex-col gap-2 px-3 pb-3 border-b-2 border-gray-300">
                    <div className="w-full">
                        <h3 className="italic font-bold text-sm text-[#3090FF]">
                            {data.no_bukti} 
                            <span className="ms-3">
                                {data.tgl_bukti}
                            </span>
                        </h3>
                        <h3 className="font-bold text-base text-gray-900 -mt-1.5">{data.nama_cust}</h3>
                    </div>

                    <div className="flex flex-row bg-[#1AC94E] p-2 rounded-sm" >
                        <div className="w-[10%] flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M480-80q-106 0-173-33.5T240-200q0-24 14.5-44.5T295-280l63 59q-9 4-19.5 9T322-200q13 16 60 28t98 12q51 0 98.5-12t60.5-28q-7-8-18-13t-21-9l62-60q28 16 43 36.5t15 45.5q0 53-67 86.5T480-80Zm1-220q99-73 149-146.5T680-594q0-102-65-154t-135-52q-70 0-135 52t-65 154q0 67 49 139.5T481-300Zm-1 100Q339-304 269.5-402T200-594q0-71 25.5-124.5T291-808q40-36 90-54t99-18q49 0 99 18t90 54q40 36 65.5 89.5T760-594q0 94-69.5 192T480-200Zm0-320q33 0 56.5-23.5T560-600q0-33-23.5-56.5T480-680q-33 0-56.5 23.5T400-600q0 33 23.5 56.5T480-520Zm0-80Z"/></svg>
                        </div>
                        <div className="w-[90%] flex items-center ps-2">
                            <h3 className="font-bold text-xs text-white">{data.lokasi}</h3>
                        </div>
                    </div>
                    <div className="flex flex-row bg-[#3090FF20] p-2 rounded-sm" >
                        <div className="w-1/3">
                            <h3 className="italic font-bold text-xs">DPP :</h3>
                            <h2 className="font-bold text-xs">{data.dpp}</h2>
                        </div>
                        <div className="w-1/3">
                            <h3 className="italic font-bold text-xs">PPN :</h3>
                            <h2 className="font-bold text-xs">{data.ppn}</h2>
                        </div>
                        <div className="w-1/3">
                            <h3 className="italic font-bold text-xs text-[#3090FF]">Total Rp:</h3>
                            <h2 className="font-bold text-xs text-[#3090FF]">{data.total}</h2>
                        </div>
                    </div>
                </div>
            ))
        }








        
        <div id="dropdownSearch" class="z-10 hidden bg-white rounded-lg shadow-sm w-60 dark:bg-gray-700">
            <div class="p-3">
            <label for="input-group-search" class="sr-only">Search</label>
            <div class="relative">
                <div class="absolute inset-y-0 rtl:inset-r-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                </svg>
                </div>
                <input type="text" id="input-group-search" class="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search user"/>
            </div>
            </div>
            <ul class="h-48 px-3 pb-3 overflow-y-auto text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownSearchButton">
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-11" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-11" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Bonnie Green</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                    <input checked id="checkbox-item-12" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                    <label for="checkbox-item-12" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Jese Leos</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-13" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-13" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Michael Gough</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-14" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-14" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Robert Wall</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-15" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-15" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Joseph Mcfall</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-16" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-16" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Leslie Livingston</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-17" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-17" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Roberta Casas</label>
                </div>
            </li>
            </ul>
            <a href="#" class="flex items-center p-3 text-sm font-medium text-red-600 border-t border-gray-200 rounded-b-lg bg-gray-50 dark:border-gray-600 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-red-500 hover:underline"></a>
        </div>

        <div id="dropdownSearchSales" class="z-10 hidden bg-white rounded-lg shadow-sm w-60 dark:bg-gray-700">
            <div class="p-3">
            <label for="input-group-search" class="sr-only">Search</label>
            <div class="relative">
                <div class="absolute inset-y-0 rtl:inset-r-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                </svg>
                </div>
                <input type="text" id="input-group-search" class="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search user"/>
            </div>
            </div>
            <ul class="h-48 px-3 pb-3 overflow-y-auto text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownSearchButton">
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-11" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-11" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Bonnie Green</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                    <input checked id="checkbox-item-12" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                    <label for="checkbox-item-12" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Jese Leos</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-13" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-13" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Michael Gough</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-14" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-14" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Robert Wall</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-15" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-15" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Joseph Mcfall</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-16" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-16" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Leslie Livingston</label>
                </div>
            </li>
            <li>
                <div class="flex items-center ps-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600">
                <input id="checkbox-item-17" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"/>
                <label for="checkbox-item-17" class="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm dark:text-gray-300">Roberta Casas</label>
                </div>
            </li>
            </ul>
            <a href="#" class="flex items-center p-3 text-sm font-medium text-red-600 border-t border-gray-200 rounded-b-lg bg-gray-50 dark:border-gray-600 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-red-500 hover:underline"></a>
        </div>
    </>
    )
}

Beranda.layout = page => <Layout children={page} title="Selamat Datang," />

export default Beranda 