import { products } from "@/lib/data";
import { ProductDetailClient } from "@/components/features/ProductDetailClient";
import Link from 'next/link';

// This function is required for static site generation with dynamic routes in App Router
export function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = products.find((p) => p.id === id);

    if (!product) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <h1>Product Not Found</h1>
                <Link href="/marketplace" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                    Back to Marketplace
                </Link>
            </div>
        );
    }

    return <ProductDetailClient product={product} />;
}
