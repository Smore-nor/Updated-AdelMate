import {NextRequest, NextResponse} from "next/server";
import {headers} from "next/headers";
import {CartItem} from "@/types/type";
import stripe from "@/config/stripe";


export async function POST(req: NextRequest) {
    const headersList = headers();
    const {cartDetails} = await req.json();
    const cartDetailsArray: CartItem[] = Object.values(cartDetails) as CartItem[];

    const lineItems = cartDetailsArray.map((item: CartItem) => {
        return {
            price_data: {
                currency: item.currency,
                product_data: {
                    name: item.name,
                    images: [item.imageSrc],
                },  
                unit_amount: item.price,
            },
            quantity: item.quantity,
        };
    });

    try {
        const session = await stripe.checkout.sessions.create({

            shipping_address_collection: {
                allowed_countries: ['US', 'CA'],
              },
              billing_address_collection: 'required',
              shipping_options: [
                {
                  shipping_rate_data: {
                    type: 'fixed_amount',
                    fixed_amount: {
                      amount: 0,
                      currency: 'usd',
                    },
                    display_name: 'Free shipping',
                    delivery_estimate: {
                      minimum: {
                        unit: 'business_day',
                        value: 5,
                      },
                      maximum: {
                        unit: 'business_day',
                        value: 7,
                      },
                    },
                  },
                },
                {
                  shipping_rate_data: {
                    type: 'fixed_amount',
                    fixed_amount: {
                      amount: 1500,
                      currency: 'usd',
                    },
                    display_name: 'Next Day Air',
                    delivery_estimate: {
                      minimum: {
                        unit: 'business_day',
                        value: 1,
                      },
                      maximum: {
                        unit: 'business_day',
                        value: 1,
                      },
                    },
                  },
                },
                {
                  shipping_rate_data: {
                    type: 'fixed_amount',
                    fixed_amount: {
                      amount: 1000,
                      currency: 'usd',
                    },
                    display_name: 'Ground Delivery',
                    delivery_estimate: {
                      minimum: {
                        unit: 'business_day',
                        value: 3,
                      },
                      maximum: {
                        unit: 'business_day',
                        value: 6,
                      },
                    },
                  },
                },
              ],

            payment_method_types: ["card"],
            line_items: lineItems,
            automatic_tax: {
              enabled: true,
            },
            mode: "payment",
            success_url: `${(await headersList).get("origin")}/thank-you`,
            cancel_url: `${(await headersList).get("origin")}/cancel`,
        });

        return NextResponse.json({sessionId: session.id});
    } catch (err) {
        console.log("Checkout Route error", err)
        return NextResponse.json({error: "Error creating checkout session"});
    }
}
