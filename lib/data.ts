export interface ProductMaterial {
    id: string;
    name: string;
    priceModifier: number; // multiplier, e.g., 1.2 = 20% more expensive
    color: string;
}

export interface ProductColor {
    id: string;
    name: string;
    hex: string;
    priceModifier: number;
}

export interface ProductDimensions {
    width: number;
    height: number;
    depth: number;
    unit: 'cm' | 'inch';
}

export interface Product {
    id: string;
    name: string;
    description: string;
    basePrice: number;
    price: number;
    category: string;
    image: string;
    rating: number;
    materials: ProductMaterial[];
    colors: ProductColor[];
    defaultDimensions: ProductDimensions;
    minDimensions: ProductDimensions;
    maxDimensions: ProductDimensions;
    model3dUrl?: string;
}

export const materials: ProductMaterial[] = [
    { id: 'oak', name: 'Oak Wood', priceModifier: 1.0, color: '#b8860b' },
    { id: 'walnut', name: 'Walnut Wood', priceModifier: 1.3, color: '#5d4037' },
    { id: 'mahogany', name: 'Mahogany', priceModifier: 1.5, color: '#4a0e0e' },
    { id: 'metal', name: 'Brushed Metal', priceModifier: 1.2, color: '#9e9e9e' },
    { id: 'velvet', name: 'Premium Velvet', priceModifier: 1.4, color: '#4a148c' },
    { id: 'leather', name: 'Italian Leather', priceModifier: 1.6, color: '#3e2723' },
    { id: 'fabric', name: 'Linen Fabric', priceModifier: 1.0, color: '#e0e0e0' },
];

export const colors: ProductColor[] = [
    { id: 'midnight', name: 'Midnight Black', hex: '#1a1a1a', priceModifier: 1.0 },
    { id: 'ivory', name: 'Ivory White', hex: '#fffff0', priceModifier: 1.0 },
    { id: 'cognac', name: 'Cognac Brown', hex: '#6b4423', priceModifier: 1.05 },
    { id: 'navy', name: 'Navy Blue', hex: '#1a237e', priceModifier: 1.05 },
    { id: 'emerald', name: 'Emerald Green', hex: '#004d40', priceModifier: 1.1 },
    { id: 'burgundy', name: 'Burgundy Red', hex: '#800020', priceModifier: 1.1 },
    { id: 'gold', name: 'Royal Gold', hex: '#c9a227', priceModifier: 1.2 },
];

export const products: Product[] = [
    {
        id: '1',
        name: 'Modern Soft Velvet Sofa',
        description: 'Experience luxury with our premium velvet sofa, designed for comfort and style. Hand-stitched details and premium cushioning.',
        basePrice: 1299,
        price: 1299,
        category: 'Living Room',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=2070',
        rating: 4.8,
        materials: [materials[4], materials[5], materials[6]],
        colors: [colors[0], colors[1], colors[3], colors[4]],
        defaultDimensions: { width: 220, height: 85, depth: 95, unit: 'cm' },
        minDimensions: { width: 180, height: 75, depth: 85, unit: 'cm' },
        maxDimensions: { width: 280, height: 95, depth: 110, unit: 'cm' },
    },
    {
        id: '2',
        name: 'Minimalist Wooden Dining Table',
        description: 'Handcrafted oak dining table that brings warmth to your dining area. Seats 6-8 people comfortably.',
        basePrice: 899,
        price: 899,
        category: 'Dining Room',
        image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=1976',
        rating: 4.5,
        materials: [materials[0], materials[1], materials[2]],
        colors: [colors[0], colors[2]],
        defaultDimensions: { width: 180, height: 76, depth: 90, unit: 'cm' },
        minDimensions: { width: 140, height: 74, depth: 80, unit: 'cm' },
        maxDimensions: { width: 240, height: 78, depth: 110, unit: 'cm' },
    },
    {
        id: '3',
        name: 'Ergonomic Office Chair',
        description: 'Boost your productivity with our scientifically designed ergonomic chair. Lumbar support and adjustable armrests.',
        basePrice: 450,
        price: 450,
        category: 'Office',
        image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=2070',
        rating: 4.9,
        materials: [materials[3], materials[5], materials[6]],
        colors: [colors[0], colors[1], colors[3]],
        defaultDimensions: { width: 68, height: 120, depth: 68, unit: 'cm' },
        minDimensions: { width: 60, height: 110, depth: 60, unit: 'cm' },
        maxDimensions: { width: 75, height: 135, depth: 75, unit: 'cm' },
    },
    {
        id: '4',
        name: 'Lounge Armchair',
        description: 'A perfect spot to read and relax. Ergonomic design with premium cushioning.',
        basePrice: 599,
        price: 599,
        category: 'Living Room',
        image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1974',
        rating: 4.7,
        materials: [materials[4], materials[5], materials[6]],
        colors: [colors[0], colors[1], colors[2], colors[4], colors[5]],
        defaultDimensions: { width: 85, height: 95, depth: 90, unit: 'cm' },
        minDimensions: { width: 75, height: 85, depth: 80, unit: 'cm' },
        maxDimensions: { width: 100, height: 110, depth: 105, unit: 'cm' },
    },
    {
        id: '5',
        name: 'Queen Size Platform Bed',
        description: 'Sleep in style with this modern platform bed frame. Solid construction with elegant finish.',
        basePrice: 750,
        price: 750,
        category: 'Bedroom',
        image: 'https://images.unsplash.com/photo-1505693416388-c03768abd167?auto=format&fit=crop&q=80&w=2070',
        rating: 4.6,
        materials: [materials[0], materials[1], materials[2]],
        colors: [colors[0], colors[1], colors[2]],
        defaultDimensions: { width: 160, height: 45, depth: 200, unit: 'cm' },
        minDimensions: { width: 140, height: 40, depth: 190, unit: 'cm' },
        maxDimensions: { width: 200, height: 55, depth: 220, unit: 'cm' },
    },
    {
        id: '6',
        name: 'Abstract Art Coffee Table',
        description: 'More than a table, a piece of art for your living room. Unique sculptural design.',
        basePrice: 350,
        price: 350,
        category: 'Living Room',
        image: 'https://images.unsplash.com/photo-1532372320572-cda25653db2c?auto=format&fit=crop&q=80&w=2070',
        rating: 4.4,
        materials: [materials[0], materials[1], materials[3]],
        colors: [colors[0], colors[1], colors[6]],
        defaultDimensions: { width: 120, height: 45, depth: 60, unit: 'cm' },
        minDimensions: { width: 90, height: 40, depth: 50, unit: 'cm' },
        maxDimensions: { width: 150, height: 55, depth: 80, unit: 'cm' },
    }
];

// Dynamic price calculation
export function calculatePrice(
    basePrice: number,
    materialModifier: number,
    colorModifier: number,
    dimensions: ProductDimensions,
    defaultDimensions: ProductDimensions
): number {
    // Size modifier based on dimension changes
    const sizeRatio = (dimensions.width * dimensions.height * dimensions.depth) /
        (defaultDimensions.width * defaultDimensions.height * defaultDimensions.depth);
    const sizeModifier = 0.7 + (sizeRatio * 0.3); // 70% base + 30% scaling

    const finalPrice = basePrice * materialModifier * colorModifier * sizeModifier;
    return Math.round(finalPrice);
}
