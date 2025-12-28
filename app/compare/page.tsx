"use client";

import { useCompare } from '@/lib/compare-context';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function ComparePage() {
    const { compareList, removeFromCompare, clearCompare } = useCompare();

    if (compareList.length === 0) {
        return (
            <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>📊</div>
                <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>No Products to Compare</h1>
                <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>
                    Add products to compare from the marketplace
                </p>
                <Link href="/marketplace">
                    <Button variant="primary">Browse Products</Button>
                </Link>
            </div>
        );
    }

    const features = [
        { key: 'price', label: 'Price' },
        { key: 'category', label: 'Category' },
        { key: 'rating', label: 'Rating' },
        { key: 'materials', label: 'Materials' },
        { key: 'colors', label: 'Colors Available' },
        { key: 'dimensions', label: 'Dimensions' },
    ];

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem' }}>Compare Products</h1>
                    <p style={{ color: 'var(--muted-foreground)' }}>
                        {compareList.length} of 4 products
                    </p>
                </div>
                <Button variant="outline" onClick={clearCompare}>Clear All</Button>
            </div>

            {/* Product Headers */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)`,
                gap: '1rem',
                marginBottom: '2rem',
            }}>
                <div /> {/* Empty corner */}
                {compareList.map(product => (
                    <div
                        key={product.id}
                        style={{
                            background: 'var(--card)',
                            borderRadius: 'var(--radius)',
                            border: '1px solid var(--border)',
                            padding: '1rem',
                            textAlign: 'center',
                            position: 'relative',
                        }}
                    >
                        <button
                            onClick={() => removeFromCompare(product.id)}
                            style={{
                                position: 'absolute',
                                top: '0.5rem',
                                right: '0.5rem',
                                background: 'var(--secondary)',
                                border: 'none',
                                borderRadius: '50%',
                                width: '24px',
                                height: '24px',
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                            }}
                        >
                            ✕
                        </button>
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{
                                width: '100%',
                                height: '120px',
                                objectFit: 'cover',
                                borderRadius: '8px',
                                marginBottom: '0.75rem',
                            }}
                        />
                        <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{product.name}</h3>
                        <Link href={`/product/${product.id}`}>
                            <Button variant="outline" size="sm" style={{ marginTop: '0.75rem' }}>
                                View Details
                            </Button>
                        </Link>
                    </div>
                ))}
            </div>

            {/* Comparison Table */}
            <div style={{
                background: 'var(--card)',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border)',
                overflow: 'hidden',
            }}>
                {features.map((feature, idx) => (
                    <div
                        key={feature.key}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)`,
                            gap: '1rem',
                            padding: '1rem 1.5rem',
                            background: idx % 2 === 0 ? 'var(--secondary)' : 'transparent',
                        }}
                    >
                        <div style={{ fontWeight: 600, color: 'var(--foreground)' }}>
                            {feature.label}
                        </div>
                        {compareList.map(product => (
                            <div key={product.id} style={{ textAlign: 'center' }}>
                                {feature.key === 'price' && (
                                    <span className="gradient-text" style={{ fontWeight: 700, fontSize: '1.2rem' }}>
                                        ${product.basePrice}
                                    </span>
                                )}
                                {feature.key === 'category' && product.category}
                                {feature.key === 'rating' && (
                                    <span style={{ color: '#fbbf24' }}>
                                        {'★'.repeat(Math.round(product.rating))} ({product.rating})
                                    </span>
                                )}
                                {feature.key === 'materials' && (
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', flexWrap: 'wrap' }}>
                                        {product.materials.slice(0, 3).map(m => (
                                            <span
                                                key={m.id}
                                                style={{
                                                    background: m.color,
                                                    width: '20px',
                                                    height: '20px',
                                                    borderRadius: '4px',
                                                    border: '1px solid var(--border)',
                                                }}
                                                title={m.name}
                                            />
                                        ))}
                                    </div>
                                )}
                                {feature.key === 'colors' && (
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem' }}>
                                        {product.colors.map(c => (
                                            <span
                                                key={c.id}
                                                style={{
                                                    background: c.hex,
                                                    width: '18px',
                                                    height: '18px',
                                                    borderRadius: '50%',
                                                    border: '1px solid var(--border)',
                                                }}
                                                title={c.name}
                                            />
                                        ))}
                                    </div>
                                )}
                                {feature.key === 'dimensions' && (
                                    <span style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)' }}>
                                        {product.defaultDimensions.width}×{product.defaultDimensions.height}×{product.defaultDimensions.depth} {product.defaultDimensions.unit}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <Link href="/marketplace">
                    <Button variant="outline">+ Add More Products</Button>
                </Link>
            </div>
        </div>
    );
}
