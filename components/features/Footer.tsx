import Link from 'next/link';

export function Footer() {
    return (
        <footer style={{
            background: 'var(--card)',
            borderTop: '1px solid var(--border)',
            padding: '4rem 0',
            marginTop: 'auto'
        }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    <div>
                        <h3 style={{ marginBottom: '1rem' }}>CASEIT</h3>
                        <p style={{ color: 'var(--muted-foreground)', maxWidth: '300px' }}>
                            Redefining the way you experience furniture shopping with cutting-edge AR technology.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1rem' }}>Shop</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <Link href="/marketplace" style={{ color: 'var(--muted-foreground)' }}>All Products</Link>
                            <Link href="/category/living-room" style={{ color: 'var(--muted-foreground)' }}>Living Room</Link>
                            <Link href="/category/office" style={{ color: 'var(--muted-foreground)' }}>Office</Link>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1rem' }}>Company</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <Link href="/about" style={{ color: 'var(--muted-foreground)' }}>About Us</Link>
                            <Link href="/contact" style={{ color: 'var(--muted-foreground)' }}>Contact</Link>
                            <Link href="/privacy" style={{ color: 'var(--muted-foreground)' }}>Privacy Policy</Link>
                        </div>
                    </div>
                </div>

                <div style={{
                    marginTop: '3rem',
                    paddingTop: '1.5rem',
                    borderTop: '1px solid var(--border)',
                    textAlign: 'center',
                    color: 'var(--muted-foreground)',
                    fontSize: '0.875rem'
                }}>
                    © {new Date().getFullYear()} CASEIT Furniture Marketplace. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
