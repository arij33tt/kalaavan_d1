import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ProductDetailsInteractive from './components/ProductDetailsInteractive';

export const metadata: Metadata = {
    title: 'Handcrafted Blue Pottery Vase - Product Details - Kalaa Van',
    description:
        'Discover this exquisite handcrafted blue pottery vase from Jaipur, featuring traditional floral patterns and natural mineral dyes. Learn about the artisan story, cultural significance, and authentic craftsmanship behind this unique piece.',
};

export default function ProductDetailsPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header cartItemCount={3} />
            <ProductDetailsInteractive />
        </main>
    );
}