import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/features/Navbar";
import { Footer } from "@/components/features/Footer";
import { CartProvider } from "@/lib/cart-context";
import { CompareProvider } from "@/lib/compare-context";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CASEIT | Premium Furniture Marketplace",
  description: "Experience luxury furniture shopping with immersive 3D/AR visualization, product customization, and room planning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className} style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <CartProvider>
          <CompareProvider>
            <Navbar />
            <div style={{ paddingTop: 'var(--header-height)', flex: 1 }}>
              {children}
            </div>
            <Footer />
          </CompareProvider>
        </CartProvider>
      </body>
    </html>
  );
}
