import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ShoppingCartInteractive from './components/ShoppingCartInteractive';

export const metadata: Metadata = {
    title: 'Shopping Cart - Kalaa Van',
    description: 'Review your selected handcrafted artisan products and proceed to secure checkout while supporting traditional craftspeople and cultural heritage.',
};

export default function ShoppingCartPage() {
    return (
        <>
            <Header cartItemCount={4} />
            <ShoppingCartInteractive />
        </>
    );
}