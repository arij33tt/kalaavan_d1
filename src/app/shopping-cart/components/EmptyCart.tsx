import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const EmptyCart = () => {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="bg-muted rounded-full p-8 mb-6">
                <Icon name="ShoppingCartIcon" size={64} className="text-muted-foreground" />
            </div>

            <h2 className="font-heading text-3xl font-semibold text-foreground mb-3 text-center">
                Your Cart is Empty
            </h2>

            <p className="font-body text-base text-muted-foreground mb-8 text-center max-w-md">
                Discover unique handcrafted treasures from talented artisans across India
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
                <Link
                    href="/product-categories"
                    className="inline-flex items-center justify-center space-x-2 bg-primary text-primary-foreground font-body text-base font-semibold px-8 py-4 rounded-md hover:bg-secondary transition-smooth focus-ring shadow-warm-sm hover:shadow-warm-md press-scale"
                >
                    <Icon name="Squares2X2Icon" size={20} />
                    <span>Browse Categories</span>
                </Link>

                <Link
                    href="/artisan-profiles"
                    className="inline-flex items-center justify-center space-x-2 bg-card text-foreground border border-border font-body text-base font-semibold px-8 py-4 rounded-md hover:bg-muted transition-smooth focus-ring shadow-warm-sm hover:shadow-warm-md press-scale"
                >
                    <Icon name="UserGroupIcon" size={20} />
                    <span>Meet Artisans</span>
                </Link>
            </div>
        </div>
    );
};

export default EmptyCart;