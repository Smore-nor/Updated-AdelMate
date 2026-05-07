
'use client'


import LogOutCart from '@/components/LogOut';
import ProductCard from '@/components/productCard'
import {Product} from '@/types/type'

import { useEffect, useState } from "react";

export default function Store() {




    const [products, setProducts] = useState<Product[]>([]);
   
  
    useEffect(() => {
      async function fetchProducts() {
        try {
          const response = await fetch("/api/products");
          const data = await response.json();
          setProducts(data);
        } catch (error) {
          console.error("Error fetching products:", error);
        } 
        
      }
      fetchProducts();
    }, []);
  



    return (
        <section className="w-full h-full mx-auto px-4 py-16 sm:px-12 sm:py-24 lg:px-8 bg-neutral-800">




        <div className="grid grid-cols-1 mb-24">


            <LogOutCart/>
        

        
        </div>





            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">


                {products.map((product: Product) => (

                    <ProductCard key={product._id} product={product}/>


                ))}
            </div>
        </section>
    )
}
