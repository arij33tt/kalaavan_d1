'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface RelatedProduct {
    id: string;
    name: string;
    price: number;
    image: string;
    artisan: string;
    category: string;
    url: string;
}

interface RelatedProductsProps {
    products: RelatedProduct[];
}

const RelatedProducts = ({ products }: RelatedProductsProps) => {
    const [scrollPosition, setScrollPosition] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const handleScroll = (direction: 'left' | 'right') => {
        if (!scrollContainerRef.current) return;

        const container = scrollContainerRef.current;
        const scrollAmount = 300;
        const newPosition =
            direction === 'left'
                ? Math.max(0, scrollPosition - scrollAmount)
                : Math.min(container.scrollWidth - container.clientWidth, scrollPosition + scrollAmount);

        container.scrollTo({ left: newPosition, behavior: 'smooth' });
        setScrollPosition(newPosition);
    };

    const formatPrice = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <div className="bg-card rounded-lg shadow-warm-md border border-border overflow-hidden">
            {/* Header */}
            <div className="bg-primary/5 border-b border-border px-6 py-4">
                <div className="flex items-center justify-between">
                    <h2 className="font-heading text-2xl font-semibold text-foreground flex items-center space-x-2">
                        <Icon name="SparklesIcon" size={28} className="text-primary" />
                        <span>You May Also Like</span>
                    </h2>
                    <div className="hidden md:flex items-center space-x-2">
                        <button
                            onClick={() => handleScroll('left')}
                            className="hover-lift press-scale focus-ring rounded-full p-2 bg-background border border-border shadow-warm-sm transition-smooth"
                            aria-label="Scroll left"
                        >
                            <Icon name="ChevronLeftIcon" size={20} className="text-foreground" />
                        </button>
                        <button
                            onClick={() => handleScroll('right')}
                            className="hover-lift press-scale focus-ring rounded-full p-2 bg-background border border-border shadow-warm-sm transition-smooth"
                            aria-label="Scroll right"
                        >
                            <Icon name="ChevronRightIcon" size={20} className="text-foreground" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Products Carousel */}
            <div className="p-6">
                <div
                    ref={scrollContainerRef}
                    className="flex space-x-4 overflow-x-auto scrollbar-hide smooth-scroll"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={product.url}
                            className="flex-shrink-0 w-64 group focus-ring rounded-lg"
                        >
                            <div className="bg-background rounded-lg shadow-warm-sm border border-border overflow-hidden transition-smooth hover:shadow-warm-md hover:-translate-y-1">
                                {/* Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <AppImage
                                        src={product.image}
                                        alt={`${product.name} - handmade ${product.category} by ${product.artisan}`}
                                        className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-4">
                                    <h3 className="font-body text-base font-semibold text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-smooth">
                                        {product.name}
                                    </h3>
                                    <p className="caption-text text-muted-foreground mb-2">{product.artisan}</p>
                                    <p className="font-heading text-lg font-bold text-primary mono-text">
                                        {formatPrice(product.price)}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RelatedProducts; 