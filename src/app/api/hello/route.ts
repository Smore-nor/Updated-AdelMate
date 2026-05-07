// Correct implementation in app/api/example/route.ts





// export async function POST(request: Request) {



//     const data = await request.json();
//     return new Response(JSON.stringify({ success: true }), { status: 200 });
//   }
  
  export async function GET() {
    return new Response(JSON.stringify({ message: "Hello World Today Friday" }), { status: 200 });
  }