

import React, {Suspense} from "react";
import OpenCart from "@/components/cart/open-cart";
import Cart from "@/components/cart";
import Link from 'next/link'
import Image from 'next/image'





export default function Navbar() {
    return (


        <nav className='grid grid-cols-3 py-6 h-24 shadow-xl shadow-white bg-neutral-700'>


                   
                <div className="sm:justify-self-end justify-self-start ml-6">
                    <Image
                    src={'./AdelMate New Logo Aug 30.svg'}
                    alt={""}
                    width={50}
                    height={50}
                    className="object-center"/>

                    </div>
              

                    <div className="justify-self-start px-2 sm:px-12">
                    <Link href="./">
                
                    <span className="text-shadow-black/50 text-xl w-full sm:text-4xl text-indigo-400 text-shadow-lg">AdelMate Online Store</span>
                    
                    </Link>
                 </div>


                    <div className="sm:mr-12 mr-6 justify-self-end">
                    <Suspense fallback={<OpenCart/>}>
                        <Cart/>
                    </Suspense>
                    </div>

        </nav>
    )
}