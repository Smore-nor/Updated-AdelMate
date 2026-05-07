import {Product} from '@/types/type'
import Image from 'next/image'
import AddToCart from "@/components/cart/add-to-cart";

type Props = {
    product: Product
}

export default function ProductCard({product}: Props) {
    return (
        <a key={product._id} className="group">
            <div
                className="aspect-h-1 aspect-w-1 w-full overflow-hidden shadow-md shadow-black/40 rounded-lg bg-white/10 xl:aspect-h-8 xl:aspect-w-7">
                <Image
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover object-center"
                />
            </div>
            <h3 className="mt-4 text-lg text-gray-300">{product.name}</h3>
            <p className="mt-1 text-base mb-12 font-medium text-gray-300">{new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(product.price / 100)}</p>
            <AddToCart product={product}/>
        </a>
    )
}