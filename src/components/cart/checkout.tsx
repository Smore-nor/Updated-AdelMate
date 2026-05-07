import {useShoppingCart} from "use-shopping-cart";
import {loadStripe} from "@stripe/stripe-js";


export default function CheckoutButton() {
    const {cartCount = 0, cartDetails} = useShoppingCart();

    const redirectToCheckout = async () => {
        try {
            const stripe = await loadStripe(process.env.NEXT_PUBLIC_TEST_STRIPE_PUBLISHABLE_KEY as string);

            if (!stripe) throw new Error('Stripe failed to initialize.');

            const checkoutResponse = await fetch('/api/checkout_sessions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({cartDetails}),
            });

            const {sessionId} = await checkoutResponse.json();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const stripeError = await (stripe as any).redirectToCheckout({sessionId});

            if (stripeError) {
                console.error(stripeError);
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <button
            onClick={() => cartCount > 0 && redirectToCheckout()}
            disabled={cartCount === 0}
            className="rounded-md border border-transparent bg-indigo-500 px-6 py-3 text-base font-medium text-white shadow-md shadow-black/50 hover:bg-indigo-800 mr-2 disabled:bg-gray-600">
            Checkout
        </button>
    );
}
