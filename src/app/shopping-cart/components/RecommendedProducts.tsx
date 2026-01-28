import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface RecommendedProduct {
    id: string;
    name: string;
    artisan: string;
    price: number;
    image: string;
    alt: string;
    productUrl: string;
}

interface RecommendedProductsProps {
    products: RecommendedProduct[];
}

const RecommendedProducts = ({ products }: RecommendedProductsProps) => {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(price).replace('₹', '₹ ');
    };

    return (
        <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="font-heading text-2xl lg:text-3xl font-semibold text-foreground mb-2">
                        You May Also Like
                    </h3>
                    <p className="font-body text-base text-muted-foreground">
                        Complementary pieces from featured artisans
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <Link
                        key={product.id}
                        href={product.productUrl}
                        className="group focus-ring rounded-lg"
                    >
                        <div className="bg-card rounded-lg border border-border overflow-hidden shadow-warm-sm hover:shadow-warm-md transition-smooth hover:-translate-y-1">
                            {/* Product Image */}
                            <div className="relative h-64 overflow-hidden">
                                <AppImage
                                    src={product.image}
                                    alt={product.alt}
                                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                                />
                            </div>

                            {/* Product Details */}
                            <div className="p-4">
                                <h4 className="font-heading text-lg font-semibold text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-smooth">
                                    {product.name}
                                </h4>
                                <p className="caption-text text-muted-foreground mb-3">
                                    By {product.artisan}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="font-heading text-xl font-bold text-primary mono-text">
                                        {formatPrice(product.price)}
                                    </span>
                                    <div className="flex items-center space-x-1 text-primary group-hover:text-secondary transition-smooth">
                                        <span className="caption-text font-medium">View</span>
                                        <Icon name="ArrowRightIcon" size={16} className="transition-smooth group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default RecommendedProducts;