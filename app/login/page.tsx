"use client";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import Link from 'next/link';

export default function LoginPage() {
    return (
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
            <div style={{ width: '100%', maxWidth: '400px', padding: '2rem', background: 'var(--card)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome Back</h1>
                    <p style={{ color: 'var(--muted-foreground)' }}>Sign in to your account</p>
                </div>

                <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Input label="Email" type="email" placeholder="john@example.com" />
                    <Input label="Password" type="password" placeholder="••••••••" />

                    <Button type="submit" size="lg" style={{ width: '100%' }}>Sign In</Button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
                    <p style={{ color: 'var(--muted-foreground)' }}>
                        Don't have an account?{' '}
                        <Link href="/register" style={{ color: 'var(--primary)', fontWeight: 500 }}>
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
