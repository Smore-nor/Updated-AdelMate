





import { useSession, signOut } from "next-auth/react"

export default function DualButOut() {
  const { data: session } = useSession()
  if (session) {
    return (


    <div className='grid grid-cols-2'>

        <div className='justify-center justify-self-center text-indigo-400 text-3xl font-semibold text-shadow-lg text-shadow-black/80'>

        Welcome {session.user.role}

        </div>
        

        <div className='justify-center justify-self-center'>

        <button className='text-lg text-gray-200 bg-indigo-400 shadow-lg shadow-black font-semibold hover:bg-orange-300 hover:text-gray-700 w-24 p-2 rounded-md' onClick={() => signOut({ callbackUrl: '/', redirect:true })}>Sign Out</button>

        </div>


    </div>


    )
  }
  

}