

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";


import { NextResponse } from "next/server";




export async function GET() {
  await connectDB();

  try {
    const products = await Product.find({});

    return NextResponse.json(products);
} catch (err) {
    console.error(err);
    return NextResponse.error();
  }
}


