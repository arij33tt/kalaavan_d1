import type { Metadata } from 'next';
import ProductCategoriesInteractive from './components/ProductCategoriesInteractive';

export const metadata: Metadata = {
    title: 'Product Categories - Kalaa Van',
    description: 'Browse through our curated selection of authentic Indian handicrafts including jewelry, home decor, art pieces, textiles, pottery, and fashion. Each category represents centuries of cultural heritage and artisan mastery.',
};

export default function ProductCategoriesPage() {
    return <ProductCategoriesInteractive />;
}