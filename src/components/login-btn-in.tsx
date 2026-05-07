





import { useSession, signIn } from "next-auth/react"

export default function DualButIn() {
  const { data: session } = useSession()
  if (session) {
    return (



<div className='flex flex-col items-center text-slate-800 text-2xl text-center mt-24'>
   
    <button className='bg-red-300 text-lg shadow-lg mt-24 font-bold hover:bg-green-300 w-24 p-2 rounded-lg'onClick={() => signIn()}>Sign In</button>
    
  </div>




    )
  }
  

}