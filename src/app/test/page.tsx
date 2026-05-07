import Navbar from '@/components/navbar'
import CartProvider from '@/components/provider'
import React from 'react'

function page() {
  return (



    <div className="grid grid-cols-5 bg-red-300 space-y-5 grid-rows-3 space-x-3 h-screen justify-center items-center p-3">

<CartProvider>
            <Navbar/>
         

   

        </CartProvider>


<div className="bg-red-600 h-1/2">One</div>
<div className="bg-blue-600 sm:col-span-3 h-1/3">Two</div>
<div className="bg-green-600 h-3/5">Three</div>
<div className="bg-yellow-600 flex mx-auto flex-col h-4/5 w-3/5 p-4">Four


<div className="bg-red-100">dfqdqwdqwdqwd</div>
<div className="bg-green-200">dfqdqwdqwdqwd</div>





</div>




<div className="bg-violet-600 w-2/3">Five</div>
    </div>
  )
}

export default page