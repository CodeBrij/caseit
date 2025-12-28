"use client";

import { useState, useRef, useCallback } from 'react';
import { Product } from '@/lib/data';
import { Button } from '@/components/ui/Button';

interface DraggableFurniture {
    id: string;
    product: Product;
    x: number;
    y: number;
    scale: number;
    rotation: number;
}

interface ARRoomViewerProps {
    products: Product[];
}

export function ARRoomViewer({ products }: ARRoomViewerProps) {
    const [roomImage, setRoomImage] = useState<string | null>(null);
    const [placedFurniture, setPlacedFurniture] = useState<DraggableFurniture[]>([]);
    const [selectedFurniture, setSelectedFurniture] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setRoomImage(event.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const addFurniture = (product: Product) => {
        const newFurniture: DraggableFurniture = {
            id: `${product.id}-${Date.now()}`,
            product,
            x: 50,
            y: 50,
            scale: 1,
            rotation: 0,
        };
        setPlacedFurniture([...placedFurniture, newFurniture]);
        setSelectedFurniture(newFurniture.id);
    };

    const handleMouseDown = (e: React.MouseEvent, furnitureId: string) => {
        e.preventDefault();
        setSelectedFurniture(furnitureId);
        setIsDragging(true);
    };

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!isDragging || !selectedFurniture || !containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        setPlacedFurniture(prev => prev.map(f =>
            f.id === selectedFurniture
                ? { ...f, x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) }
                : f
        ));
    }, [isDragging, selectedFurniture]);

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const updateScale = (delta: number) => {
        if (!selectedFurniture) return;
        setPlacedFurniture(prev => prev.map(f =>
            f.id === selectedFurniture
                ? { ...f, scale: Math.max(0.3, Math.min(2, f.scale + delta)) }
                : f
        ));
    };

    const updateRotation = (delta: number) => {
        if (!selectedFurniture) return;
        setPlacedFurniture(prev => prev.map(f =>
            f.id === selectedFurniture
                ? { ...f, rotation: f.rotation + delta }
                : f
        ));
    };

    const removeFurniture = () => {
        if (!selectedFurniture) return;
        setPlacedFurniture(prev => prev.filter(f => f.id !== selectedFurniture));
        setSelectedFurniture(null);
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', minHeight: '500px' }}>
            {/* Room Canvas */}
            <div
                ref={containerRef}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={{
                    position: 'relative',
                    background: roomImage ? `url(${roomImage})` : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: 'var(--radius)',
                    border: '2px dashed var(--border)',
                    overflow: 'hidden',
                    minHeight: '400px',
                }}
            >
                {!roomImage ? (
                    <label style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                    }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📸</div>
                        <p style={{ fontWeight: 600, color: 'var(--foreground)' }}>Upload Your Room Photo</p>
                        <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                            Click or drag to upload
                        </p>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            style={{ display: 'none' }}
                        />
                    </label>
                ) : (
                    <>
                        {/* Placed furniture */}
                        {placedFurniture.map(furniture => (
                            <div
                                key={furniture.id}
                                onMouseDown={(e) => handleMouseDown(e, furniture.id)}
                                style={{
                                    position: 'absolute',
                                    left: `${furniture.x}%`,
                                    top: `${furniture.y}%`,
                                    transform: `translate(-50%, -50%) scale(${furniture.scale}) rotate(${furniture.rotation}deg)`,
                                    cursor: isDragging ? 'grabbing' : 'grab',
                                    border: selectedFurniture === furniture.id ? '3px solid var(--primary-solid)' : 'none',
                                    borderRadius: '8px',
                                    boxShadow: selectedFurniture === furniture.id
                                        ? '0 0 20px rgba(201, 162, 39, 0.5)'
                                        : '0 4px 20px rgba(0,0,0,0.3)',
                                    transition: isDragging ? 'none' : 'box-shadow 0.3s',
                                }}
                            >
                                <img
                                    src={furniture.product.image}
                                    alt={furniture.product.name}
                                    style={{
                                        width: '120px',
                                        height: '100px',
                                        objectFit: 'cover',
                                        borderRadius: '6px',
                                        pointerEvents: 'none',
                                    }}
                                    draggable={false}
                                />
                            </div>
                        ))}

                        {/* Reset button */}
                        <button
                            onClick={() => { setRoomImage(null); setPlacedFurniture([]); }}
                            style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                padding: '0.5rem 1rem',
                                borderRadius: '0.5rem',
                                border: 'none',
                                background: 'var(--glass-bg)',
                                backdropFilter: 'blur(10px)',
                                color: 'var(--foreground)',
                                cursor: 'pointer',
                                fontSize: '0.85rem',
                            }}
                        >
                            🔄 New Room
                        </button>
                    </>
                )}
            </div>

            {/* Sidebar */}
            <div style={{
                background: 'var(--card)',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border)',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
            }}>
                <h3 style={{ fontSize: '1.1rem' }}>🛋️ Furniture</h3>

                {/* Furniture list */}
                <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {products.slice(0, 4).map(product => (
                        <button
                            key={product.id}
                            onClick={() => addFurniture(product)}
                            disabled={!roomImage}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem',
                                borderRadius: '0.75rem',
                                border: '1px solid var(--border)',
                                background: 'var(--secondary)',
                                cursor: roomImage ? 'pointer' : 'not-allowed',
                                opacity: roomImage ? 1 : 0.5,
                                transition: 'all 0.2s',
                            }}
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                style={{ width: '50px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
                            />
                            <div style={{ textAlign: 'left', flex: 1 }}>
                                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--foreground)' }}>
                                    {product.name.split(' ').slice(0, 2).join(' ')}
                                </p>
                                <p style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>
                                    ${product.basePrice}
                                </p>
                            </div>
                            <span>+</span>
                        </button>
                    ))}
                </div>

                {/* Controls */}
                {selectedFurniture && roomImage && (
                    <div style={{
                        borderTop: '1px solid var(--border)',
                        paddingTop: '1rem',
                    }}>
                        <p style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.75rem' }}>Controls</p>
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <button onClick={() => updateScale(-0.1)} style={controlButtonStyle}>−</button>
                            <span style={{ flex: 1, textAlign: 'center', fontSize: '0.85rem', color: 'var(--muted-foreground)' }}>Size</span>
                            <button onClick={() => updateScale(0.1)} style={controlButtonStyle}>+</button>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            <button onClick={() => updateRotation(-15)} style={controlButtonStyle}>↺</button>
                            <span style={{ flex: 1, textAlign: 'center', fontSize: '0.85rem', color: 'var(--muted-foreground)' }}>Rotate</span>
                            <button onClick={() => updateRotation(15)} style={controlButtonStyle}>↻</button>
                        </div>
                        <Button variant="outline" size="sm" onClick={removeFurniture} style={{ width: '100%' }}>
                            🗑️ Remove
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}

const controlButtonStyle: React.CSSProperties = {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    background: 'var(--secondary)',
    cursor: 'pointer',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
};
