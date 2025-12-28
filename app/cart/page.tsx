"use client";

import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
                <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your cart is empty</h1>
                <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
                <Link href="/marketplace">
                    <Button size="lg">Start Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Your Cart ({items.length} items)</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '4rem' }}>
                {/* Cart Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {items.map((item) => (
                        <div key={item.id} style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem', background: 'var(--card)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                            <div style={{ width: '100px', height: '100px', background: '#f1f1f1', borderRadius: 'var(--radius)', overflow: 'hidden', flexShrink: 0 }}>
                                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{item.name}</h3>
                                        <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>{item.category}</p>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem' }}
                                    >
                                        Remove
                                    </button>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.5rem', padding: '0.25rem' }}>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer' }}
                                        >
                                            -
                                        </button>
                                        <span style={{ width: '24px', textAlign: 'center', fontWeight: 500 }}>{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer' }}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>${item.price * item.quantity}</span>
                                </div>
                            </div>
                        </div>
                    ))}

                    <Button variant="outline" onClick={() => clearCart()} style={{ alignSelf: 'flex-start' }}>Clear Cart</Button>
                </div>

                {/* Order Summary */}
                <div style={{ background: 'var(--muted)', padding: '2rem', borderRadius: 'var(--radius)', height: 'fit-content' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted-foreground)' }}>
                            <span>Subtotal</span>
                            <span>${total}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted-foreground)' }}>
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted-foreground)' }}>
                            <span>Tax</span>
                            <span>${Math.round(total * 0.08)}</span>
                        </div>
                        <div style={{ borderTop: '1px solid var(--border)', margin: '0.5rem 0' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.25rem' }}>
                            <span>Total</span>
                            <span>${total + Math.round(total * 0.08)}</span>
                        </div>
                    </div>

                    <Button size="lg" style={{ width: '100%' }}>Proceed to Checkout</Button>
                </div>
            </div>
        </div>
    );
}
