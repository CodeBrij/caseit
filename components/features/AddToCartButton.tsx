"use client";

import { useCart } from "@/lib/cart-context";
import { Product } from "@/lib/data";
import { Button } from "../ui/Button";

export function AddToCartButton({ product }: { product: Product }) {
    const { addToCart } = useCart();

    return (
        <Button
            size="lg"
            style={{ flex: 1, padding: '1rem' }}
            onClick={() => {
                addToCart(product);
                alert('Added to cart!'); // Simple feedback
            }}
        >
            Add to Cart
        </Button>
    );
}
