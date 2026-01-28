'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ProductVariant {
    id: string;
    name: string;
    available: boolean;
}

interface ProductInfoProps {
    name: string;
    price: number;
    originalPrice?: number;
    description: string;
    culturalSignificance: string;
    variants?: ProductVariant[];
    inStock: boolean;
    onAddToCart: (quantity: number, variantId?: string) => void;
}

const ProductInfo = ({
    name,
    price,
    originalPrice,
    description,
    culturalSignificance,
    variants = [],
    inStock,
    onAddToCart,
}: ProductInfoProps) => {
    const [quantity, setQuantity] = useState(1);
    const [selectedVariant, setSelectedVariant] = useState<string>(
        variants.find((v) => v.available)?.id || ''
    );
    const [isAddingToCart, setIsAddingToCart] = useState(false);

    const handleQuantityChange = (change: number) => {
        const newQuantity = quantity + change;
        if (newQuantity >= 1 && newQuantity <= 10) {
            setQuantity(newQuantity);
        }
    };

    const handleAddToCart = () => {
        setIsAddingToCart(true);
        onAddToCart(quantity, selectedVariant);
        setTimeout(() => {
            setIsAddingToCart(false);
        }, 1000);
    };

    const formatPrice = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const discountPercentage = originalPrice
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0;

    return (
        <div className="space-y-6">
            {/* Product Name */}
            <div>
                <h1 className="font-heading text-3xl lg:text-4xl font-semibold text-foreground mb-2">
                    {name}
                </h1>
                {inStock ? (
                    <div className="flex items-center space-x-2">
                        <Icon name="CheckCircleIcon" size={20} className="text-success" />
                        <span className="caption-text text-success font-medium">In Stock</span>
                    </div>
                ) : (
                    <div className="flex items-center space-x-2">
                        <Icon name="XCircleIcon" size={20} className="text-error" />
                        <span className="caption-text text-error font-medium">Out of Stock</span>
                    </div>
                )}
            </div>

            {/* Price */}
            <div className="flex items-baseline space-x-3">
                <span className="font-heading text-3xl font-bold text-primary mono-text">
                    {formatPrice(price)}
                </span>
                {originalPrice && (
                    <>
                        <span className="font-body text-xl text-muted-foreground line-through mono-text">
                            {formatPrice(originalPrice)}
                        </span>
                        <span className="bg-success text-success-foreground px-2 py-1 rounded-md caption-text font-bold">
                            {discountPercentage}% OFF
                        </span>
                    </>
                )}
            </div>

            {/* Description */}
            <div className="border-t border-border pt-6">
                <h3 className="font-body text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                    Product Description
                </h3>
                <p className="font-body text-base text-foreground leading-relaxed">{description}</p>
            </div>

            {/* Cultural Significance */}
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                    <Icon name="SparklesIcon" size={24} className="text-accent flex-shrink-0 mt-0.5" />
                    <div>
                        <h3 className="font-body text-sm font-semibold text-foreground mb-1 uppercase tracking-wide">
                            Cultural Significance
                        </h3>
                        <p className="font-body text-sm text-foreground leading-relaxed">
                            {culturalSignificance}
                        </p>
                    </div>
                </div>
            </div>

            {/* Variants */}
            {variants.length > 0 && (
                <div>
                    <h3 className="font-body text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                        Select Variant
                    </h3>
                    <div className="flex flex-wrap gap-3">
                        {variants.map((variant) => (
                            <button
                                key={variant.id}
                                onClick={() => variant.available && setSelectedVariant(variant.id)}
                                disabled={!variant.available}
                                className={`px-4 py-2 rounded-md border-2 transition-smooth focus-ring ${selectedVariant === variant.id
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : variant.available
                                            ? 'border-border hover:border-primary' : 'border-border opacity-50 cursor-not-allowed'
                                    } ${variant.available ? 'hover-lift press-scale' : ''}`}
                            >
                                <span className="font-body text-sm font-medium">{variant.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Quantity Selector */}
            <div>
                <h3 className="font-body text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                    Quantity
                </h3>
                <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-border rounded-md overflow-hidden">
                        <button
                            onClick={() => handleQuantityChange(-1)}
                            disabled={quantity <= 1}
                            className="px-4 py-3 hover:bg-muted transition-smooth focus-ring disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Decrease quantity"
                        >
                            <Icon name="MinusIcon" size={20} className="text-foreground" />
                        </button>
                        <span className="px-6 py-3 mono-text font-semibold text-foreground border-x border-border min-w-[60px] text-center">
                            {quantity}
                        </span>
                        <button
                            onClick={() => handleQuantityChange(1)}
                            disabled={quantity >= 10}
                            className="px-4 py-3 hover:bg-muted transition-smooth focus-ring disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Increase quantity"
                        >
                            <Icon name="PlusIcon" size={20} className="text-foreground" />
                        </button>
                    </div>
                    <span className="caption-text text-muted-foreground">Maximum 10 per order</span>
                </div>
            </div>

            {/* Add to Cart Button */}
            <button
                onClick={handleAddToCart}
                disabled={!inStock || isAddingToCart || (variants.length > 0 && !selectedVariant)}
                className="w-full bg-primary text-primary-foreground py-4 rounded-md font-body text-base font-semibold hover:bg-secondary transition-smooth hover-lift press-scale focus-ring shadow-warm-md disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary disabled:transform-none"
            >
                {isAddingToCart ? (
                    <span className="flex items-center justify-center space-x-2">
                        <Icon name="CheckIcon" size={20} />
                        <span>Added to Cart!</span>
                    </span>
                ) : (
                    <span className="flex items-center justify-center space-x-2">
                        <Icon name="ShoppingCartIcon" size={20} />
                        <span>Add to Cart</span>
                    </span>
                )}
            </button>

            {/* Trust Signals */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="flex items-center space-x-3">
                    <Icon name="TruckIcon" size={24} className="text-primary" />
                    <div>
                        <p className="caption-text font-semibold text-foreground">Free Shipping</p>
                        <p className="caption-text text-muted-foreground text-xs">On orders above ₹2,000</p>
                    </div>
                </div>
                <div className="flex items-center space-x-3">
                    <Icon name="ShieldCheckIcon" size={24} className="text-primary" />
                    <div>
                        <p className="caption-text font-semibold text-foreground">Authentic Craft</p>
                        <p className="caption-text text-muted-foreground text-xs">Verified artisan work</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;