
import { withAuth, NextRequestWithAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  
    function middleware(request: NextRequestWithAuth) {
     

        if (request.nextUrl.pathname.startsWith("/store")
            && request.nextauth.token?.role !== "Bakery") {  //Shops1,3 and 4 can go to shop but not store
            return NextResponse.rewrite(
                new URL("/store", request.url)
            )
        }
        if (request.nextUrl.pathname.startsWith("/store")     //Shop2 can go to shop and store
            && request.nextauth.token?.role !== "Shop2") {
            return NextResponse.rewrite(
                new URL("/store", request.url)
            )
        }
        if (request.nextUrl.pathname.startsWith("/store")
            && request.nextauth.token?.role !== "Shop2") {   //Shop2 can go to store but not Shop1 3 and 4
            return NextResponse.rewrite(
                new URL("/denied", request.url)
            )
        }


    },
    {
        callbacks: {
            authorized: ({ token }) => !!token
        },
    }
)

export const config = { matcher: ["/store"] }