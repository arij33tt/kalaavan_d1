'use client';

import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface CategoryCardProps {
    id: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    productCount: number;
    culturalRegion: string;
    href: string;
}

const CategoryCard = ({
    title,
    description,
    image,
    imageAlt,
    productCount,
    culturalRegion,
    href,
}: CategoryCardProps) => {
    return (
        <Link
            href={href}
            className="group block bg-card rounded-lg shadow-warm-md border border-border overflow-hidden transition-smooth hover:shadow-warm-lg hover:-translate-y-1 focus-ring"
        >
            {/* Image Container */}
            <div className="relative h-64 overflow-hidden">
                <AppImage
                    src={image}
                    alt={imageAlt}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />

                {/* Product Count Badge */}
                <div className="absolute top-4 right-4 bg-card px-3 py-1.5 rounded-full shadow-warm-sm">
                    <span className="caption-text text-foreground font-medium mono-text">
                        {productCount} Products
                    </span>
                </div>

                {/* Cultural Region Badge */}
                <div className="absolute bottom-4 left-4 bg-primary/90 px-3 py-1.5 rounded-full">
                    <span className="caption-text text-primary-foreground font-medium">
                        {culturalRegion}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-smooth">
                    {title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                    {description}
                </p>

                {/* Explore Button */}
                <div className="flex items-center justify-between">
                    <span className="font-body text-sm font-medium text-primary group-hover:text-secondary transition-smooth">
                        Explore Category
                    </span>
                    <Icon
                        name="ArrowRightIcon"
                        size={20}
                        className="text-primary group-hover:text-secondary transition-smooth group-hover:translate-x-1"
                    />
                </div>
            </div>
        </Link>
    );
};

export default CategoryCard;