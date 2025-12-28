"use client";

import { useState, useEffect, useRef } from 'react';

interface ModelViewerProps {
    image: string;
    modelSrc?: string;
    arEnabled?: boolean;
}

export function ModelViewer3D({ image, modelSrc, arEnabled = true }: ModelViewerProps) {
    const [viewMode, setViewMode] = useState<'image' | '3d'>('image');
    const [isLoaded, setIsLoaded] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Load model-viewer script from CDN
    useEffect(() => {
        if (viewMode === '3d' && !isLoaded) {
            const script = document.createElement('script');
            script.type = 'module';
            script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.3.0/model-viewer.min.js';
            script.onload = () => setIsLoaded(true);
            document.head.appendChild(script);
        }
    }, [viewMode, isLoaded]);

    // Demo 3D model from Google's sample models (astronaut)
    const modelUrl = modelSrc || 'https://modelviewer.dev/shared-assets/models/Astronaut.glb';

    return (
        <div style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '4/3',
            background: 'var(--card)',
            borderRadius: 'var(--radius)',
            overflow: 'hidden',
            border: '1px solid var(--border)'
        }}>
            {viewMode === 'image' ? (
                <img
                    src={image}
                    alt="Product View"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            ) : (
                <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
                    {/* Using dangerouslySetInnerHTML to render the custom element */}
                    <div
                        style={{ width: '100%', height: '100%' }}
                        dangerouslySetInnerHTML={{
                            __html: `
                                <model-viewer
                                    src="${modelUrl}"
                                    alt="3D Product Model"
                                    ar
                                    ar-modes="webxr scene-viewer quick-look"
                                    camera-controls
                                    auto-rotate
                                    shadow-intensity="1"
                                    style="width: 100%; height: 100%; background: linear-gradient(180deg, #1a1a24 0%, #0a0a0f 100%);"
                                ></model-viewer>
                            `
                        }}
                    />
                </div>
            )}

            {/* Controls */}
            <div style={{
                position: 'absolute',
                bottom: '1.5rem',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '0.5rem',
                padding: '0.5rem',
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(12px)',
                borderRadius: '2rem',
                border: '1px solid var(--glass-border)',
                zIndex: 10
            }}>
                <button
                    onClick={() => setViewMode('image')}
                    style={{
                        padding: '0.5rem 1.25rem',
                        borderRadius: '1.5rem',
                        border: 'none',
                        background: viewMode === 'image' ? 'var(--primary-solid)' : 'transparent',
                        color: viewMode === 'image' ? 'var(--primary-foreground)' : 'var(--foreground)',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        transition: 'all 0.3s ease'
                    }}
                >
                    Photos
                </button>
                <button
                    onClick={() => setViewMode('3d')}
                    style={{
                        padding: '0.5rem 1.25rem',
                        borderRadius: '1.5rem',
                        border: 'none',
                        background: viewMode === '3d' ? 'var(--accent)' : 'transparent',
                        color: viewMode === '3d' ? '#fff' : 'var(--foreground)',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        transition: 'all 0.3s ease'
                    }}
                >
                    View in 3D
                </button>
            </div>

            {/* AR Badge */}
            {arEnabled && (
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'linear-gradient(135deg, var(--primary-solid), var(--accent))',
                    color: '#fff',
                    padding: '0.35rem 1rem',
                    borderRadius: '1rem',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
                    zIndex: 10
                }}>
                    3D • AR
                </div>
            )}
        </div>
    );
}
