<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @viteReactRefresh
    @vite('resources/js/app.jsx')
    @inertiaHead
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap" rel="stylesheet">
    {{-- <link rel="stylesheet" href="style.css"> --}}
    <style>
        :root{
            --primary:#ff7a00;
            --primary-dark:#e96d00;
            --bg:#f9f9f9;
            --white:#ffffff;
            --gray:#777;
        }

        *{
            margin:0;
            padding:0;
            box-sizing:border-box;
            font-family: 'Segoe UI', sans-serif;
        }

        body{
            background:var(--bg);
        }

        section{
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            min-height:100vh;
            padding:40px;
        }

        .active{
            display:flex;
            flex-direction:column;
            justify-content:center;
            align-items:center;
        }

        .card{
            background:var(--white);
            padding:40px;
            border-radius:16px;
            box-shadow:0 10px 25px rgba(0,0,0,0.08);
            width:100%;
            max-width:400px;
        }

        h1,h2{
            color:var(--primary);
            margin-bottom:20px;
            text-align:center;
        }

        button{
            background:var(--primary);
            color:white;
            border:none;
            padding:12px 20px;
            border-radius:10px;
            cursor:pointer;
            transition:0.2s;
            margin:5px;
        }

        button:hover{
            background:var(--primary-dark);
        }

        input{
            width:100%;
            padding:12px;
            margin-bottom:15px;
            border-radius:10px;
            border:1px solid #ddd;
        }

        .nav{
            position:fixed;
            top:0;
            width:100%;
            background:white;
            padding:10px;
            box-shadow:0 5px 15px rgba(0,0,0,0.05);
            display:flex;
            justify-content:center;
            gap:10px;
            z-index:999;
        }

        .display-number{
            font-size:80px;
            font-weight:bold;
            color:var(--primary);
        }

        .loket{
            font-size:30px;
            color:var(--gray);
        }

        .customer-button{
            font-size:24px;
            padding:20px 40px;
        }

        .admin-buttons button{
            width:200px;
            font-size:18px;
        }
    </style>
</head>
<body class="w-screen h-screen">
    @inertia
</body>
<script>
    // let nomor = 23;

    // function showPage(id){
    //     document.querySelectorAll("section").forEach(sec=>{
    //         sec.classList.remove("active");
    //     });
    //     document.getElementById(id).classList.add("active");
    // }


    // const ambilAntrian = async () => {
    // try {
    //     const res = await axios.post("/queue/take/1"); // lobby id 1
    //     alert("Nomor Antrian Anda: " + res.data.queue_number);
    // } catch (err) {
    //     console.log(err);
    // }
    // };

    // function panggil(){
    //     alert("Memanggil Antrian A-" + nomor.toString().padStart(3,'0'));
    // }

    // function panggilUlang(){
    //     alert("Memanggil Ulang Antrian");
    // }

    // function selesai(){
    //     alert("Antrian Selesai");
    // }
</script>
<script src="https://cdn.jsdelivr.net/npm/flowbite@3.1.2/dist/flowbite.min.js"></script>

</html>