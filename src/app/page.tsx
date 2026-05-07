



import React from 'react'
import Link from 'next/link'

function MyApp({  }) {
  return (



<div className="grid grid-cols-1 place-items-center h-screen bg-[url('/office.png')] bg-cover bg-center w-full">

    
  <div className="sm:text-7xl text-5xl text-shadow-md text-shadow-black text-center text-indigo-400 font-bold ">

  AdelMate

  </div>
  <div className="sm:text-5xl text-2xl -mt-36 text-shadow-md text-shadow-black text-center text-indigo-400">

The Ultimate Mate for Everyday Life!

</div>
<div className="sm:text-3xl text-xl -mt-36 p-4 text-shadow-sm text-shadow-black text-center text-indigo-400">
Online Purchase of AdelMate Coming Soon
  


</div>
   <div className="-mt-70">
  <Link href="/store">
    <button className="w-48 h-12 text-center mt-24 hover:bg-green-300 font-semibold shadow-black text-gray-100 hover:text-gray-600 rounded-md shadow-lg px-4 bg-indigo-400">Merchant Login</button>
  </Link>
</div>

  </div>
   
  );
}

export default MyApp;