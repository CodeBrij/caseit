import { HeroSection } from "@/components/features/HeroSection";
import { ProductGrid } from "@/components/features/ProductGrid";
import { products } from "@/lib/data";

export default function Home() {
  const featuredProducts = products.slice(0, 3); // Get first 3 products

  return (
    <>
      <HeroSection />

      <div style={{ padding: '4rem 0' }}>
        <ProductGrid title="Featured Collection" products={featuredProducts} />
      </div>

      <section style={{ background: 'var(--secondary)', padding: '5rem 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Why Choose <span className="gradient-text">CASEIT</span>?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginTop: '3rem' }}>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Premium Design</h3>
              <p style={{ color: 'var(--muted-foreground)' }}>Curated pieces from world-class designers.</p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📱</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>AR Visualization</h3>
              <p style={{ color: 'var(--muted-foreground)' }}>See how it looks in your space before you buy.</p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚚</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Fast Delivery</h3>
              <p style={{ color: 'var(--muted-foreground)' }}>Real-time tracking for every order.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
