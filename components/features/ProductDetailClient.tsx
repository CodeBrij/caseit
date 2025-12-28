"use client";

import { useState, useCallback } from 'react';
import { products, Product } from "@/lib/data";
import { ModelViewer3D } from "@/components/features/ProductViewer";
import { Button } from "@/components/ui/Button";
import { AddToCartButton } from "@/components/features/AddToCartButton";
import { CustomizationPanel } from "@/components/features/CustomizationPanel";
import { useCompare } from "@/lib/compare-context";
import Link from 'next/link';

interface ProductDetailClientProps {
    product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
    const [currentPrice, setCurrentPrice] = useState(product.basePrice);
    const { addToCompare, isInCompare, removeFromCompare } = useCompare();
    const inCompare = isInCompare(product.id);

    const handlePriceChange = useCallback((price: number) => {
        setCurrentPrice(price);
    }, []);

    const toggleCompare = () => {
        if (inCompare) {
            removeFromCompare(product.id);
        } else {
            addToCompare(product);
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <Link href="/marketplace" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '2rem', color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>
                ← Back to Marketplace
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>
                {/* Left Column: Visuals */}
                <div>
                    <ModelViewer3D image={product.image} arEnabled={true} />
                    <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} style={{ aspectRatio: '1/1', background: 'var(--secondary)', borderRadius: 'var(--radius)', cursor: 'pointer', border: i === 1 ? '2px solid var(--primary-solid)' : '1px solid var(--border)', overflow: 'hidden' }}>
                                <img src={product.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Details */}
                <div>
                    <span className="gradient-text" style={{ fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {product.category}
                    </span>
                    <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>{product.name}</h1>

                    {/* Dynamic Price Display */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <span className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 700 }}>${currentPrice}</span>
                        {currentPrice !== product.basePrice && (
                            <span style={{ fontSize: '1.2rem', color: 'var(--muted-foreground)', textDecoration: 'line-through' }}>
                                ${product.basePrice}
                            </span>
                        )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', color: '#fbbf24', marginBottom: '1.5rem' }}>
                        {'★'.repeat(Math.round(product.rating))}
                        <span style={{ color: 'var(--muted-foreground)', marginLeft: '0.5rem', fontSize: '0.9rem' }}>({product.rating} / 5)</span>
                    </div>

                    <p style={{ fontSize: '1.1rem', lineHeight: 1.6, color: 'var(--muted-foreground)', marginBottom: '1.5rem' }}>
                        {product.description}
                    </p>

                    {/* Customization Panel */}
                    <CustomizationPanel product={product} onPriceChange={handlePriceChange} />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <AddToCartButton product={product} />
                            <Button
                                variant="outline"
                                size="lg"
                                style={{ padding: '0 1rem' }}
                                onClick={toggleCompare}
                            >
                                {inCompare ? '✓ Compare' : '📊'}
                            </Button>
                            <Button variant="outline" size="lg" style={{ padding: '0 1rem' }}>❤</Button>
                        </div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', textAlign: 'center', marginTop: '0.5rem' }}>
                            Free delivery within 3-5 business days.
                        </p>
                    </div>

                    {inCompare && (
                        <Link href="/compare" style={{ display: 'block', marginTop: '1rem' }}>
                            <Button variant="outline" size="sm" style={{ width: '100%' }}>
                                View Comparison →
                            </Button>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
