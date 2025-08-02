import { Link } from "@inertiajs/react";
import CodeBlock from "../Components/CodeBlocks"
import Layout from "../Layouts/Layout"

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
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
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
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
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
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
            {
                no_bukti : "PO0045647712",
                nama_barang : "AMSAFE RED(12+12)/24",
                tgl_bukti : "01-07-2025",
                total : 5030422000,
            },
        ]
    },
];

function Order({ nama }) {

    return (
    <>        
        <div className="flex w-full flex-col px-3 gap-2 mt-1">
            <button data-modal-target="static-modal" data-modal-toggle="static-modal" class="block text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" type="button">
                Buat Order
            </button>
            <form class="flex items-center w-full">   
                <label for="voice-search" class="sr-only">Search</label>
                <div class="relative w-full">
                    <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                        </svg>
                    </div>
                    <input type="text" id="voice-search" class="bg-[#3090FF20] text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 pe-[3rem] p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Cari Sisa Order" required />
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

        <div id="static-modal" data-modal-backdrop="static" tabindex="-1" aria-hidden="true" class="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[80] justify-center items-center w-full md:inset-0 h-full bg-[#59595995]">
            <div class="relative p-4 w-full h-full max-h-screen">
                <div class="relative h-full bg-white rounded-lg flex flex-col shadow-sm dark:bg-gray-700">
                    <div class="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600 border-gray-200">
                        <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
                            Static modal
                        </h3>
                        <button type="button" class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white" data-modal-hide="static-modal">
                            <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                            </svg>
                            <span class="sr-only">Close modal</span>
                        </button>
                    </div>
                    <div class="p-4 md:p-5 space-y-4 h-full overflow-y-auto">
                        <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                            With less than a month to go before the European Union enacts new consumer privacy laws for its citizens, companies around the world are updating their terms of service agreements to comply.
                        </p>
                        <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                            The European Union’s General Data Protection Regulation (G.D.P.R.) goes into effect on May 25 and is meant to ensure a common set of data rights in the European Union. It requires organizations to notify users as soon as possible of high-risk data breaches that could personally affect them.
                        </p>
                        <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                            With less than a month to go before the European Union enacts new consumer privacy laws for its citizens, companies around the world are updating their terms of service agreements to comply.
                        </p>
                        <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                            The European Union’s General Data Protection Regulation (G.D.P.R.) goes into effect on May 25 and is meant to ensure a common set of data rights in the European Union. It requires organizations to notify users as soon as possible of high-risk data breaches that could personally affect them.
                        </p>
                        <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                            With less than a month to go before the European Union enacts new consumer privacy laws for its citizens, companies around the world are updating their terms of service agreements to comply.
                        </p>
                        <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                            The European Union’s General Data Protection Regulation (G.D.P.R.) goes into effect on May 25 and is meant to ensure a common set of data rights in the European Union. It requires organizations to notify users as soon as possible of high-risk data breaches that could personally affect them.
                        </p>
                        <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                            With less than a month to go before the European Union enacts new consumer privacy laws for its citizens, companies around the world are updating their terms of service agreements to comply.
                        </p>
                        <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                            The European Union’s General Data Protection Regulation (G.D.P.R.) goes into effect on May 25 and is meant to ensure a common set of data rights in the European Union. It requires organizations to notify users as soon as possible of high-risk data breaches that could personally affect them.
                        </p>
                    </div>
                    <div class="flex items-center p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
                        <button data-modal-hide="static-modal" type="button" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">I accept</button>
                        <button data-modal-hide="static-modal" type="button" class="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700">Decline</button>
                    </div>
                </div>
            </div>
        </div>


    </>
    )
}

Order.layout = page => <Layout children={page} title="Sales Order" />

export default Order 