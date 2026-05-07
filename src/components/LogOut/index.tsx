
'use client'




import DualButOut from '@/components/login-btn-out'
import { SessionProvider } from 'next-auth/react';


export default function LogOutCart() {
  return (
    <div className="">
     
       
    <SessionProvider>

      <DualButOut/>
 
    </SessionProvider>
   



    </div>
  );
}