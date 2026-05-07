import './globals.css'
import type {Metadata} from 'next'
import {Inter} from 'next/font/google'
import React from "react";


const inter = Inter({subsets: ['latin']})

export const metadata: Metadata = {
    title: 'AdelMate Shopping Cart',
    description: 'Online Product Store Featuring AdelMate'
}

export default function RootLayout({children,}: { children: React.ReactNode }) {
    return (

        <html lang="en">
        <body className={inter.className}>

       
                <main>{children}</main>
         

    
        </body>
        </html>

    )
}





