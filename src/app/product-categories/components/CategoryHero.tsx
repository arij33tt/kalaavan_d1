import Icon from '@/components/ui/AppIcon';

interface CategoryHeroProps {
    totalCategories: number;
    totalProducts: number;
}

const CategoryHero = ({ totalCategories, totalProducts }: CategoryHeroProps) => {
    return (
        <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <Icon name="Squares2X2Icon" size={32} className="text-primary" />
                        <span className="caption-text text-primary font-semibold uppercase tracking-wider">
                            Explore Our Collections
                        </span>
                    </div>

                    <h1 className="font-heading text-4xl lg:text-5xl font-bold text-foreground mb-6">
                        Handcrafted Categories
                    </h1>

                    <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
                        Browse through our curated selection of authentic Indian handicrafts, each category representing centuries of cultural heritage and artisan mastery
                    </p>

                    {/* Stats */}
                    <div className="flex items-center justify-center space-x-8">
                        <div className="text-center">
                            <div className="font-heading text-3xl font-bold text-primary mb-1 mono-text">
                                {totalCategories}
                            </div>
                            <div className="caption-text text-muted-foreground">
                                Craft Categories
                            </div>
                        </div>
                        <div className="w-px h-12 bg-border" />
                        <div className="text-center">
                            <div className="font-heading text-3xl font-bold text-primary mb-1 mono-text">
                                {totalProducts}+
                            </div>
                            <div className="caption-text text-muted-foreground">
                                Unique Products
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CategoryHero;