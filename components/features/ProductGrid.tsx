"use client";

import Link from 'next/link';
import { Product } from '@/lib/data';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface ProductGridProps {
    title?: string;
    products: Product[];
}

export function ProductGrid({ title, products }: ProductGridProps) {
    return (
        <section style={{ padding: '4rem 0' }}>
            <div className="container">
                {title && (
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>{title}</h2>
                )}

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '2rem'
                }}>
                    {products.map((product) => (
                        <Link key={product.id} href={`/product/${product.id}`}>
                            <Card
                                className="group"
                                style={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    overflow: 'hidden',
                                    transition: 'transform 0.3s ease',
                                    cursor: 'pointer'
                                }}
                            >
                                {/* Image Container */}
                                <div style={{
                                    position: 'relative',
                                    paddingTop: '75%', /* 4:3 Aspect Ratio */
                                    background: '#f1f1f1',
                                    overflow: 'hidden'
                                }}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.5s ease',
                                        }}
                                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                    />
                                </div>

                                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                                        <div>
                                            <span style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: 500 }}>{product.category}</span>
                                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '0.25rem' }}>{product.name}</h3>
                                        </div>
                                        <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>${product.price}</span>
                                    </div>

                                    <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {product.description}
                                    </p>

                                    <div style={{ marginTop: 'auto' }}>
                                        <Button variant="outline" style={{ width: '100%' }}>View Details</Button>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
