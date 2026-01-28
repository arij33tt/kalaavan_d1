import type { Metadata } from 'next';
import HomeLandingInteractive from './components/HomeLandingInteractive';

export const metadata: Metadata = {
    title: 'Home - Kalaa Van | Authentic Indian Artisan Marketplace',
    description: 'Discover authentic handcrafted products from skilled Indian artisans. Shop jewelry, home decor, textiles, pottery, and more while supporting local makers and preserving cultural heritage.',
};

export default function HomeLandingPage() {
    return <HomeLandingInteractive />;
}