"use client";

import { useState, useMemo } from 'react';
import { products, Product } from '@/lib/data';
import { ProductGrid } from '@/components/features/ProductGrid';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function MarketplacePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [sortOption, setSortOption] = useState<'price-asc' | 'price-desc' | 'rating'>('rating');

    const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Filter by category
        if (selectedCategory !== 'All') {
            result = result.filter(p => p.category === selectedCategory);
        }

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
        }

        // Sort
        if (sortOption === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOption === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortOption === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [searchQuery, selectedCategory, sortOption]);

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Marketplace</h1>
                <p style={{ color: 'var(--muted-foreground)' }}>Discover our exclusive collection.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '3rem' }}>
                {/* Sidebar Filters */}
                <aside style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Search</h3>
                        <Input
                            placeholder="Search furniture..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Categories</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    style={{
                                        textAlign: 'left',
                                        background: 'none',
                                        border: 'none',
                                        padding: '0.5rem 0',
                                        cursor: 'pointer',
                                        color: selectedCategory === cat ? 'var(--primary)' : 'var(--muted-foreground)',
                                        fontWeight: selectedCategory === cat ? 600 : 400
                                    }}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Sort By</h3>
                        <select
                            className="glass"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--input)', background: 'var(--background)' }}
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value as any)}
                        >
                            <option value="rating">Top Rated</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                        </select>
                    </div>
                </aside>

                {/* Product Grid */}
                <div>
                    {filteredProducts.length > 0 ? (
                        <ProductGrid products={filteredProducts} />
                    ) : (
                        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--muted-foreground)' }}>
                            No products found matching your criteria.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
