import Link from 'next/link';
import { Button } from '../ui/Button';

export function HeroSection() {
    return (
        <section style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            background: 'linear-gradient(180deg, #0a0a0f 0%, #0d0d14 100%)',
        }}>
            {/* Decorative Background Elements */}
            <div style={{
                position: 'absolute',
                top: '10%',
                left: '10%',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
                filter: 'blur(60px)',
                animation: 'float 8s ease-in-out infinite',
            }} />
            <div style={{
                position: 'absolute',
                bottom: '20%',
                right: '15%',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(201,162,39,0.12) 0%, transparent 70%)',
                filter: 'blur(50px)',
                animation: 'float 6s ease-in-out infinite reverse',
            }} />

            {/* Gold Border Decoration */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '70vw',
                height: '70vh',
                border: '1px solid rgba(201,162,39,0.1)',
                borderRadius: '2rem',
                pointerEvents: 'none',
            }} />

            <div className="container" style={{ textAlign: 'center', maxWidth: '900px', position: 'relative', zIndex: 1 }}>
                {/* Brand Badge */}
                <div style={{
                    display: 'inline-block',
                    padding: '0.5rem 1.5rem',
                    borderRadius: '2rem',
                    border: '1px solid var(--primary-solid)',
                    color: 'var(--primary-solid)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    marginBottom: '2rem'
                }}>
                    ✦ Luxury Furniture Redefined ✦
                </div>

                <h1 style={{
                    fontSize: 'clamp(3rem, 7vw, 6rem)',
                    fontWeight: 700,
                    marginBottom: '1.5rem',
                    lineHeight: 1.05,
                    letterSpacing: '-0.03em',
                }}>
                    Experience <span className="gradient-text">Timeless</span><br />Elegance
                </h1>
                <p style={{
                    fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                    marginBottom: '3rem',
                    color: 'var(--muted-foreground)',
                    maxWidth: '650px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    lineHeight: 1.7
                }}>
                    Discover our curated collection of artisan-crafted furniture.
                    Visualize pieces in your space with immersive 3D & AR technology before you buy.
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link href="/marketplace">
                        <Button size="lg">
                            Explore Collection
                        </Button>
                    </Link>
                    <Link href="/about">
                        <Button variant="outline" size="lg">
                            Our Story
                        </Button>
                    </Link>
                </div>

                {/* Stats Row */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', marginTop: '5rem', flexWrap: 'wrap' }}>
                    <div>
                        <div className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 700 }}>500+</div>
                        <div style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>Exclusive Pieces</div>
                    </div>
                    <div>
                        <div className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 700 }}>98%</div>
                        <div style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>Client Satisfaction</div>
                    </div>
                    <div>
                        <div className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 700 }}>AR</div>
                        <div style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>3D Visualization</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
