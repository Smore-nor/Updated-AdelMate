import Link from "next/link"

export default function Denied() {
    return (
        <section className="flex flex-col h-[50vh] gap-12 text-red-400 items-center">
            <h1 className="text-5xl mt-24">Access Denied</h1>
            <p className="text-3xl max-w-2xl text-center">You are logged in, but you do not have the
                required access level to view this page.
            </p>
            <Link href="/" className="text-3xl hover:text-white font-bold">Return to Home Page</Link>
        </section>
    )
}