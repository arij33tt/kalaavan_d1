import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface RelatedArtisan {
    id: string;
    name: string;
    craft: string;
    location: string;
    image: string;
    alt: string;
    productsCount: number;
    followersCount: number;
}

interface RelatedArtisansProps {
    artisans: RelatedArtisan[];
}

const RelatedArtisans = ({ artisans }: RelatedArtisansProps) => {
    return (
        <div className="space-y-8">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto">
                <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-foreground mb-4">
                    Discover More Artisans
                </h2>
                <p className="font-body text-base text-muted-foreground">
                    Explore other talented makers preserving traditional crafts and cultural heritage
                </p>
            </div>

            {/* Artisans Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {artisans.map((artisan) => (
                    <Link
                        key={artisan.id}
                        href="/artisan-profiles"
                        className="group focus-ring rounded-lg"
                    >
                        <div className="bg-card rounded-lg shadow-warm-md border border-border overflow-hidden transition-smooth hover:shadow-warm-lg hover:-translate-y-1">
                            {/* Artisan Image */}
                            <div className="relative h-64 overflow-hidden">
                                <AppImage
                                    src={artisan.image}
                                    alt={artisan.alt}
                                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />

                                {/* Verified Badge */}
                                <div className="absolute top-4 right-4 bg-card/95 backdrop-blur-sm p-2 rounded-full shadow-warm-sm">
                                    <Icon name="CheckBadgeIcon" size={20} className="text-primary" />
                                </div>
                            </div>

                            {/* Artisan Info */}
                            <div className="p-5 space-y-3">
                                <div>
                                    <h3 className="font-body text-lg font-semibold text-foreground group-hover:text-primary transition-smooth mb-1">
                                        {artisan.name}
                                    </h3>
                                    <p className="caption-text text-primary font-medium mb-1">
                                        {artisan.craft}
                                    </p>
                                    <div className="flex items-center space-x-1 text-muted-foreground">
                                        <Icon name="MapPinIcon" size={14} />
                                        <span className="caption-text">{artisan.location}</span>
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="flex items-center justify-between pt-3 border-t border-border">
                                    <div className="text-center">
                                        <p className="font-heading text-lg font-bold text-foreground">
                                            {artisan.productsCount}
                                        </p>
                                        <p className="caption-text text-muted-foreground">Products</p>
                                    </div>
                                    <div className="w-px h-8 bg-border" />
                                    <div className="text-center">
                                        <p className="font-heading text-lg font-bold text-foreground">
                                            {artisan.followersCount}
                                        </p>
                                        <p className="caption-text text-muted-foreground">Followers</p>
                                    </div>
                                </div>

                                {/* View Profile Link */}
                                <div className="flex items-center justify-center space-x-2 text-primary group-hover:text-secondary transition-smooth pt-2">
                                    <span className="caption-text font-semibold">View Profile</span>
                                    <Icon
                                        name="ArrowRightIcon"
                                        size={14}
                                        className="transition-smooth group-hover:translate-x-1"
                                    />
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default RelatedArtisans;