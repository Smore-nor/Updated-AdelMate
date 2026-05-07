

import React, {Suspense} from "react";
import CartProvider from "@/components/provider";
import { Toaster} from 'react-hot-toast';
import Navbar from "@/components/navbar";




export default function Store({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (

        <div >

       
        <CartProvider>
         
            <Navbar/>


            <Suspense>
                <div>{children}</div>
            </Suspense>


            <Toaster
             position="top-center"
           
            />

        </CartProvider>
       
        </div>
    

    );
}


