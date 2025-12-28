"use client";

import { useState, useEffect } from 'react';
import { Product, ProductMaterial, ProductColor, ProductDimensions, calculatePrice } from '@/lib/data';

interface CustomizationPanelProps {
    product: Product;
    onPriceChange: (price: number) => void;
}

export function CustomizationPanel({ product, onPriceChange }: CustomizationPanelProps) {
    const [selectedMaterial, setSelectedMaterial] = useState<ProductMaterial>(product.materials[0]);
    const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
    const [dimensions, setDimensions] = useState<ProductDimensions>(product.defaultDimensions);
    const [activeTab, setActiveTab] = useState<'color' | 'material' | 'size'>('color');

    useEffect(() => {
        const newPrice = calculatePrice(
            product.basePrice,
            selectedMaterial.priceModifier,
            selectedColor.priceModifier,
            dimensions,
            product.defaultDimensions
        );
        onPriceChange(newPrice);
    }, [selectedMaterial, selectedColor, dimensions, product, onPriceChange]);

    const tabs = [
        { id: 'color', label: 'Color', icon: '🎨' },
        { id: 'material', label: 'Material', icon: '🪵' },
        { id: 'size', label: 'Dimensions', icon: '📐' },
    ];

    return (
        <div style={{
            background: 'var(--card)',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)',
            padding: '1.5rem',
            marginTop: '1.5rem',
        }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>✨</span> Customize Your Piece
            </h3>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as 'color' | 'material' | 'size')}
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            borderRadius: '0.75rem',
                            border: 'none',
                            background: activeTab === tab.id ? 'var(--primary-solid)' : 'var(--secondary)',
                            color: activeTab === tab.id ? 'var(--primary-foreground)' : 'var(--foreground)',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '0.85rem',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        {tab.icon} {tab.label}
                    </button>
                ))}
            </div>

            {/* Color Selection */}
            {activeTab === 'color' && (
                <div>
                    <p style={{ color: 'var(--muted-foreground)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                        Selected: <strong style={{ color: 'var(--foreground)' }}>{selectedColor.name}</strong>
                    </p>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        {product.colors.map(color => (
                            <button
                                key={color.id}
                                onClick={() => setSelectedColor(color)}
                                style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    background: color.hex,
                                    border: selectedColor.id === color.id
                                        ? '3px solid var(--primary-solid)'
                                        : '2px solid var(--border)',
                                    cursor: 'pointer',
                                    boxShadow: selectedColor.id === color.id
                                        ? '0 0 15px rgba(201, 162, 39, 0.4)'
                                        : 'none',
                                    transition: 'all 0.3s ease',
                                }}
                                title={color.name}
                            />
                        ))}
                    </div>
                    {selectedColor.priceModifier > 1 && (
                        <p style={{ color: 'var(--accent)', fontSize: '0.8rem', marginTop: '0.75rem' }}>
                            +{Math.round((selectedColor.priceModifier - 1) * 100)}% premium color
                        </p>
                    )}
                </div>
            )}

            {/* Material Selection */}
            {activeTab === 'material' && (
                <div>
                    <p style={{ color: 'var(--muted-foreground)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                        Selected: <strong style={{ color: 'var(--foreground)' }}>{selectedMaterial.name}</strong>
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {product.materials.map(material => (
                            <button
                                key={material.id}
                                onClick={() => setSelectedMaterial(material)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '1rem',
                                    borderRadius: '0.75rem',
                                    border: selectedMaterial.id === material.id
                                        ? '2px solid var(--primary-solid)'
                                        : '1px solid var(--border)',
                                    background: selectedMaterial.id === material.id
                                        ? 'rgba(201, 162, 39, 0.1)'
                                        : 'var(--secondary)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                }}
                            >
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '8px',
                                    background: material.color,
                                }} />
                                <div style={{ textAlign: 'left', flex: 1 }}>
                                    <p style={{ fontWeight: 600, color: 'var(--foreground)' }}>{material.name}</p>
                                    {material.priceModifier > 1 && (
                                        <p style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>
                                            +{Math.round((material.priceModifier - 1) * 100)}%
                                        </p>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Dimension Sliders */}
            {activeTab === 'size' && (
                <div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>Width</label>
                            <span style={{ fontWeight: 600 }}>{dimensions.width} {dimensions.unit}</span>
                        </div>
                        <input
                            type="range"
                            min={product.minDimensions.width}
                            max={product.maxDimensions.width}
                            value={dimensions.width}
                            onChange={(e) => setDimensions({ ...dimensions, width: Number(e.target.value) })}
                            style={{ width: '100%', accentColor: 'var(--primary-solid)' }}
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>Height</label>
                            <span style={{ fontWeight: 600 }}>{dimensions.height} {dimensions.unit}</span>
                        </div>
                        <input
                            type="range"
                            min={product.minDimensions.height}
                            max={product.maxDimensions.height}
                            value={dimensions.height}
                            onChange={(e) => setDimensions({ ...dimensions, height: Number(e.target.value) })}
                            style={{ width: '100%', accentColor: 'var(--primary-solid)' }}
                        />
                    </div>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>Depth</label>
                            <span style={{ fontWeight: 600 }}>{dimensions.depth} {dimensions.unit}</span>
                        </div>
                        <input
                            type="range"
                            min={product.minDimensions.depth}
                            max={product.maxDimensions.depth}
                            value={dimensions.depth}
                            onChange={(e) => setDimensions({ ...dimensions, depth: Number(e.target.value) })}
                            style={{ width: '100%', accentColor: 'var(--primary-solid)' }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
