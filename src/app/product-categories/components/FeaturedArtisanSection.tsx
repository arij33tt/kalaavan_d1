import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface FeaturedArtisan {
    id: string;
    name: string;
    craft: string;
    region: string;
    story: string;
    image: string;
    imageAlt: string;
    profileUrl: string;
}

interface FeaturedArtisanSectionProps {
    artisans: FeaturedArtisan[];
}

const FeaturedArtisanSection = ({ artisans }: FeaturedArtisanSectionProps) => {
    return (
        <section className="py-16 bg-muted/30">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center mb-12">
                    <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-foreground mb-4">
                        Meet the Makers
                    </h2>
                    <p className="font-body text-base text-muted-foreground max-w-2xl mx-auto">
                        Discover the artisans behind these crafts and the cultural heritage they preserve through their work
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {artisans.map((artisan) => (
                        <Link
                            key={artisan.id}
                            href={artisan.profileUrl}
                            className="group block bg-card rounded-lg shadow-warm-sm border border-border overflow-hidden transition-smooth hover:shadow-warm-md hover:-translate-y-1 focus-ring"
                        >
                            {/* Image */}
                            <div className="relative h-56 overflow-hidden">
                                <AppImage
                                    src={artisan.image}
                                    alt={artisan.imageAlt}
                                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="font-heading text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-smooth">
                                    {artisan.name}
                                </h3>
                                <p className="caption-text text-primary font-medium mb-2">
                                    {artisan.craft} • {artisan.region}
                                </p>
                                <p className="font-body text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                                    {artisan.story}
                                </p>

                                {/* View Profile Link */}
                                <div className="flex items-center space-x-2 text-primary group-hover:text-secondary transition-smooth">
                                    <span className="font-body text-sm font-medium">
                                        View Profile
                                    </span>
                                    <Icon
                                        name="ArrowRightIcon"
                                        size={16}
                                        className="transition-smooth group-hover:translate-x-1"
                                    />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedArtisanSection;