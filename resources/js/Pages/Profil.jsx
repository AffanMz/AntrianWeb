import { Link } from "@inertiajs/react";
import CodeBlock from "../Components/CodeBlocks"
import Layout from "../Layouts/Layout"


function Profil({ nama }) {

    const handleLogout = async (value) =>  {
       var data = await axios.post("/logout");
    }



    return (
    <>  
        <div className="px-5 mt-5 w-full">
            <button className="px-5  w-full py-2 cursor-pointer rounded-sm bg-red-500 hover:bg-red-600 text-white font-bold" onClick={() => handleLogout()}>
                Logout
            </button>
        </div>
    </>
    )
}

Profil.layout = page => <Layout children={page} title="Profile User" />

export default Profil 