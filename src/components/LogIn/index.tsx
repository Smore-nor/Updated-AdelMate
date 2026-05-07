
'use client'




import { SessionProvider } from 'next-auth/react';
import DualButIn from '../login-btn-in';


export default function LogInCart() {
  return (
    <div className="bg-red-200">
     
       
 <SessionProvider>

  <DualButIn/>
 
    </SessionProvider>
   



    </div>
  );
}