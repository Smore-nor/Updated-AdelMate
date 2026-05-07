import {formatCurrencyString, useShoppingCart} from "use-shopping-cart";
import Image from 'next/image'
import {XCircleIcon} from "@heroicons/react/24/outline";
import toast from 'react-hot-toast';


 type CartItem = {
    id: string;
    name: string;
    price: number;
    currency: string;
    quantity: number;
    imageSrc?: string;
    imageAlt?: string;
   
  
}

type Props = {
    item: CartItem;
  }
  

  
  export const CartItem: React.FC<Props> = ({ item }) => {

  

    const {removeItem} = useShoppingCart();

    const handleRemoveItem = () => {
        removeItem(item.id);
        toast.custom((t) => (
            <div
              className={`bg-red-300 px-6 py-4 mt-24 shadow-lg shadow-black text-center rounded-md ${
                t.visible ? 'animate-custom-enter' : 'animate-custom-leave'
              }`}
            >
              {item.name} ({item.quantity}) Removed from Cart
            </div>
          ),
        
          { duration: 1000 }
        
        );
         
    };

    return (
        <div className="flex items-center gap-4 py-3">
            <div>

                <Image
                    src={item.imageSrc as string}
                    alt={item.imageAlt as string}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover object-center group-hover:opacity-60"
                />



                         
                {item.name} <span className="text-xs">({item.quantity})</span>


            </div>

            <div className="ml-auto">
                {formatCurrencyString({value: item.price, currency: "USD"})}
            </div>

            <button
                onClick={() => handleRemoveItem()}
                className="hover:bg-emerald-50 transition-colors rounded-full duration-500 p-1"
            >
                <XCircleIcon className="h-5 w-5 text-red-400 hover:text-green-300" aria-hidden="true"/>
            </button>
        </div>
    )
}