import { products } from "@/lib/data";
import { ARRoomViewer } from "@/components/features/ARRoomViewer";

export default function ARPlannerPage() {
    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <span className="gradient-text" style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    AR Experience
                </span>
                <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Room Planner</h1>
                <p style={{ color: 'var(--muted-foreground)', marginTop: '0.5rem', maxWidth: '600px' }}>
                    Upload a photo of your room and drag furniture to visualize how it would look in your space.
                </p>
            </div>

            <ARRoomViewer products={products} />

            <div style={{
                marginTop: '3rem',
                padding: '1.5rem',
                background: 'var(--card)',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border)',
            }}>
                <h3 style={{ marginBottom: '1rem' }}>💡 Tips</h3>
                <ul style={{ color: 'var(--muted-foreground)', lineHeight: 1.8 }}>
                    <li>Upload a clear, well-lit photo of your room for best results</li>
                    <li>Click on placed furniture to select it, then use controls to resize or rotate</li>
                    <li>Add multiple pieces to create your perfect layout</li>
                    <li>Take a screenshot to save and share your design</li>
                </ul>
            </div>
        </div>
    );
}
