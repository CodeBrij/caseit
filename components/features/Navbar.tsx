"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { useCart } from '@/lib/cart-context';

export function Navbar() {
    const pathname = usePathname();
    const { count } = useCart();

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Marketplace', href: '/marketplace' },
        { name: 'AR Planner', href: '/ar-planner' },
        { name: 'Compare', href: '/compare' },
    ];

    return (
        <header
            style={{
                position: 'fixed',
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 50,
                width: '90%',
                maxWidth: '1100px',
            }}
        >
            {/* Curved Blur Bar Behind */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(10, 10, 15, 0.6)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRadius: '50px',
                    border: '1px solid rgba(201, 162, 39, 0.15)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
                }}
            />

            {/* Navbar Content */}
            <div
                style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem 2rem',
                    height: '70px',
                }}
            >
                {/* Logo */}
                <Link href="/" className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                    CASEIT
                </Link>

                {/* Desktop Nav */}
                <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            style={{
                                color: pathname === link.href ? 'var(--primary-solid)' : 'var(--foreground)',
                                fontWeight: 500,
                                fontSize: '0.9rem',
                                transition: 'color 0.3s ease',
                                position: 'relative',
                            }}
                        >
                            {link.name}
                            {pathname === link.href && (
                                <span style={{
                                    position: 'absolute',
                                    bottom: '-6px',
                                    left: '0',
                                    right: '0',
                                    height: '2px',
                                    background: 'var(--primary-solid)',
                                    borderRadius: '1px',
                                }} />
                            )}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                    <Link href="/cart">
                        <div style={{ position: 'relative', cursor: 'pointer', padding: '0.5rem' }}>
                            <span style={{ fontSize: '1.2rem' }}>🛒</span>
                            {count > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '0',
                                    right: '0',
                                    background: 'var(--accent)',
                                    color: 'white',
                                    fontSize: '0.6rem',
                                    width: '15px',
                                    height: '15px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 700
                                }}>
                                    {count}
                                </span>
                            )}
                        </div>
                    </Link>
                    <Link href="/login">
                        <Button variant="primary" size="sm" style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}>Sign In</Button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
