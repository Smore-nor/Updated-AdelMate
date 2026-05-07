'use client';

import {useState, useTransition} from "react";
import {Product} from "@/types/type";
import {useShoppingCart} from "use-shopping-cart";
import toast from 'react-hot-toast';





type Props = {
    product: Product
}

enum Action {
    Increment,
    Decrement
}

export default function AddToCart({product}: Props) {
    const [isPending] = useTransition();
    const [quantity, setQuantity] = useState(1);
    const {addItem} = useShoppingCart();



    const handleQuantity = (action: Action) => {
        switch (action) {
            case Action.Increment:
                if (quantity >= 10) return;
                setQuantity(quantity + 1)
                break;
            case Action.Decrement:
                if (quantity <= 1) return;
                setQuantity(quantity - 1)
                break;
        }
    }
           

            const handleAddToCart = () => {
                   
                addItem(product,{count: quantity});


                toast.custom((t) => (
                   
                    <div
                      className={`bg-indigo-600 px-6 py-4 mt-24 shadow-lg text-white/80 shadow-black animate-bounce text-center rounded-md ${
                        t.visible ? 'animate-custom-enter' : 'animate-custom-leave'
                      }`}
                    >
                      <span className='font-semibold'>{product.name} </span>({quantity}) Added to Cart
                    </div>
                   
                  ),{ duration: 1500 }
                
                
        
                );
                };
             

    return (
        <div>
            <div
                className="w-full h-12 flex bg-white/10 flex-row justify-center rounded-md">
                <button
                    data-action="decrement"
                    className={
                        ' h-full w-20 cursor-pointer outline-none py-3'
                    }
                    onClick={() => handleQuantity(Action.Decrement)}
                    aria-label={`Add one ${product.name} to your cart`}
                >
                    <span className="m-auto text-gray-300 hover:text-red-500 text-2xl">−</span>
                </button>
                <input
                 
                    className="text-center w-full text-base  text-gray-300 flex items-center outline-none bg-transparent"
                    name="custom-input-number"
                    readOnly
                    value={quantity}
                ></input>
                <button
                    data-action="increment"
                    className="h-full w-20 cursor-pointer text-lg py-3"
                    onClick={() => handleQuantity(Action.Increment)}
                    aria-label={`Add one ${product.name} to your cart`}
                >
                    <span className="m-auto text-gray-300  hover:text-green-700 text-2xl">+</span>
                </button>
            </div>
            <button aria-label="Add item to cart" title="Add Item to Cart" disabled={isPending}
                    className='w-full bg-indigo-300 mt-4 py-2 px-8 rounded-md hover:bg-black focus:bg-green-200 hover:text-white'

                    onClick={handleAddToCart}><span>Add To Cart</span></button>

                      
        </div>
    )

}

