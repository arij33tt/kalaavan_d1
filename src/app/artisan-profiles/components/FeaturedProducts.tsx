'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    alt: string;
    category: string;
    rating: number;
    reviewCount: number;
    inStock: boolean;
}

interface FeaturedProductsProps {
    products: Product[];
    artisanName: string;
}

const FeaturedProducts = ({ products, artisanName }: FeaturedProductsProps) => {
    const [isHydrated, setIsHydrated] = useState(false);
    const [addedToCart, setAddedToCart] = useState<Set<string>>(new Set());

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const handleAddToCart = (productId: string) => {
        if (!isHydrated) return;
        setAddedToCart(new Set(addedToCart).add(productId));

        setTimeout(() => {
            setAddedToCart((prev) => {
                const newSet = new Set(prev);
                newSet.delete(productId);
                return newSet;
            });
        }, 2000);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(price);
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <Icon
                key={index}
                name="StarIcon"
                size={16}
                variant={index < Math.floor(rating) ? 'solid' : 'outline'}
                className={index < Math.floor(rating) ? 'text-warning' : 'text-border'}
            />
        ));
    };

    return (
        <div className="space-y-8">
            {/* Section Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-foreground mb-2">
                        Featured Products
                    </h2>
                    <p className="font-body text-base text-muted-foreground">
                        Handcrafted pieces by {artisanName}
                    </p>
                </div>
                <Link
                    href="/product-categories"
                    className="hidden md:flex items-center space-x-2 text-primary hover:text-secondary transition-smooth focus-ring rounded-md px-4 py-2"
                >
                    <span className="font-body text-sm font-medium">View All Products</span>
                    <Icon name="ArrowRightIcon" size={16} />
                </Link>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="bg-card rounded-lg shadow-warm-md border border-border overflow-hidden transition-smooth hover:shadow-warm-lg hover:-translate-y-1 group"
                    >
                        {/* Product Image */}
                        <Link href="/product-details" className="block relative h-64 overflow-hidden">
                            <AppImage
                                src={product.image}
                                alt={product.alt}
                                className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                            />
                            {!product.inStock && (
                                <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                                    <span className="bg-card px-4 py-2 rounded-full font-body text-sm font-semibold text-foreground">
                                        Out of Stock
                                    </span>
                                </div>
                            )}
                            {product.originalPrice && (
                                <div className="absolute top-4 right-4 bg-error text-error-foreground px-3 py-1.5 rounded-full shadow-warm-sm">
                                    <span className="caption-text font-bold">
                                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                                    </span>
                                </div>
                            )}
                        </Link>

                        {/* Product Details */}
                        <div className="p-5 space-y-3">
                            <div>
                                <p className="caption-text text-primary font-medium mb-1">
                                    {product.category}
                                </p>
                                <Link
                                    href="/product-details"
                                    className="font-body text-lg font-semibold text-foreground group-hover:text-primary transition-smooth line-clamp-2"
                                >
                                    {product.name}
                                </Link>
                            </div>

                            {/* Rating */}
                            <div className="flex items-center space-x-2">
                                <div className="flex items-center space-x-1">
                                    {renderStars(product.rating)}
                                </div>
                                <span className="caption-text text-muted-foreground">
                                    ({product.reviewCount})
                                </span>
                            </div>

                            {/* Price */}
                            <div className="flex items-baseline space-x-2">
                                <span className="font-heading text-2xl font-bold text-foreground mono-text">
                                    {formatPrice(product.price)}
                                </span>
                                {product.originalPrice && (
                                    <span className="font-body text-sm text-muted-foreground line-through mono-text">
                                        {formatPrice(product.originalPrice)}
                                    </span>
                                )}
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                onClick={() => handleAddToCart(product.id)}
                                disabled={!isHydrated || !product.inStock}
                                className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-body font-semibold transition-smooth focus-ring ${!product.inStock
                                        ? 'bg-muted text-muted-foreground cursor-not-allowed'
                                        : addedToCart.has(product.id)
                                            ? 'bg-success text-success-foreground'
                                            : 'bg-primary text-primary-foreground hover-lift press-scale'
                                    }`}
                            >
                                <Icon
                                    name={addedToCart.has(product.id) ? 'CheckIcon' : 'ShoppingCartIcon'}
                                    size={20}
                                />
                                <span>
                                    {!product.inStock
                                        ? 'Out of Stock'
                                        : addedToCart.has(product.id)
                                            ? 'Added to Cart' : 'Add to Cart'}
                                </span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Mobile View All Link */}
            <Link
                href="/product-categories"
                className="md:hidden flex items-center justify-center space-x-2 text-primary hover:text-secondary transition-smooth focus-ring rounded-md px-4 py-3 bg-card border border-border"
            >
                <span className="font-body text-sm font-medium">View All Products</span>
                <Icon name="ArrowRightIcon" size={16} />
            </Link>
        </div>
    );
};

export default FeaturedProducts;