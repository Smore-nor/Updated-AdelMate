export type CartItem = {
    id: string;
    name: string;
    price: number;
    currency: string;
    quantity: number;
    imageSrc: string;
    imageAlt: string;
   
  
}


export type Product = {
    _id: string;
    name: string;
    price: number;
    currency: string;
    imageSrc: string;
    imageAlt: string;
    sku: string;
}