'use client'

import React from 'react'
import {CartProvider as USCProvider} from 'use-shopping-cart'

type Props = {
    children: React.ReactNode
}
export default function CartProvider({children}: Props) {


    return (
        <USCProvider
       // @ts-expect-error protect
            mode="payment"
            cartMode="checkout-session"
            stripe={process.env.NEXT_PUBLIC_TEST_STRIPE_PUBLISHABLE_KEY as string}
            currency={'USD'}
            successUrl={'http://http://localhost:3000'}
            cancelUrl={'http://http://localhost:3000'}
            allowedCountries={['US', 'GB', 'CA']}
            billingAddressCollection={true}
        >
            {children}
        </USCProvider>
    )
}