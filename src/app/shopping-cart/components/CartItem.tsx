'use client';

import { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface CartItemData {
    id: string;
    name: string;
    artisan: string;
    craft: string;
    price: number;
    quantity: number;
    image: string;
    alt: string;
    productUrl: string;
    estimatedDelivery: string;
}

interface CartItemProps {
    item: CartItemData;
    onQuantityChange: (id: string, newQuantity: number) => void;
    onRemove: (id: string) => void;
    onSaveForLater: (id: string) => void;
}

const CartItem = ({ item, onQuantityChange, onRemove, onSaveForLater }: CartItemProps) => {
    const [isRemoving, setIsRemoving] = useState(false);

    const handleQuantityDecrease = () => {
        if (item.quantity > 1) {
            onQuantityChange(item.id, item.quantity - 1);
        }
    };

    const handleQuantityIncrease = () => {
        if (item.quantity < 10) {
            onQuantityChange(item.id, item.quantity + 1);
        }
    };

    const handleRemove = () => {
        setIsRemoving(true);
        setTimeout(() => {
            onRemove(item.id);
        }, 300);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(price).replace('₹', '₹ ');
    };

    return (
        <div
            className={`bg-card rounded-lg border border-border p-6 transition-smooth ${isRemoving ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                }`}
        >
            <div className="flex flex-col md:flex-row gap-6">
                {/* Product Image */}
                <Link
                    href={item.productUrl}
                    className="flex-shrink-0 w-full md:w-32 h-32 overflow-hidden rounded-md focus-ring"
                >
                    <AppImage
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover hover-lift transition-smooth"
                    />
                </Link>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                            <Link
                                href={item.productUrl}
                                className="font-heading text-xl font-semibold text-foreground hover:text-primary transition-smooth focus-ring rounded-md"
                            >
                                {item.name}
                            </Link>
                            <p className="caption-text text-muted-foreground mt-1">
                                By <span className="text-primary font-medium">{item.artisan}</span> • {item.craft}
                            </p>
                        </div>

                        {/* Remove Button - Desktop */}
                        <button
                            onClick={handleRemove}
                            className="hidden md:flex items-center justify-center hover-lift press-scale focus-ring rounded-md p-2"
                            aria-label="Remove item from cart"
                        >
                            <Icon name="XMarkIcon" size={20} className="text-muted-foreground hover:text-error transition-smooth" />
                        </button>
                    </div>

                    {/* Price and Quantity Controls */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
                        <div className="flex items-center space-x-4">
                            {/* Quantity Controls */}
                            <div className="flex items-center space-x-3">
                                <span className="caption-text text-muted-foreground font-medium">Qty:</span>
                                <div className="flex items-center border border-border rounded-md">
                                    <button
                                        onClick={handleQuantityDecrease}
                                        disabled={item.quantity <= 1}
                                        className="px-3 py-2 hover:bg-muted transition-smooth focus-ring disabled:opacity-50 disabled:cursor-not-allowed"
                                        aria-label="Decrease quantity"
                                    >
                                        <Icon name="MinusIcon" size={16} className="text-foreground" />
                                    </button>
                                    <span className="px-4 py-2 mono-text font-medium text-foreground border-x border-border min-w-[3rem] text-center">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={handleQuantityIncrease}
                                        disabled={item.quantity >= 10}
                                        className="px-3 py-2 hover:bg-muted transition-smooth focus-ring disabled:opacity-50 disabled:cursor-not-allowed"
                                        aria-label="Increase quantity"
                                    >
                                        <Icon name="PlusIcon" size={16} className="text-foreground" />
                                    </button>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                                <p className="font-heading text-2xl font-semibold text-foreground mono-text">
                                    {formatPrice(item.price * item.quantity)}
                                </p>
                                {item.quantity > 1 && (
                                    <p className="caption-text text-muted-foreground">
                                        {formatPrice(item.price)} each
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center space-x-3">
                            <button
                                onClick={() => onSaveForLater(item.id)}
                                className="flex items-center space-x-2 caption-text text-primary hover:text-secondary transition-smooth focus-ring rounded-md px-3 py-2"
                            >
                                <Icon name="BookmarkIcon" size={16} />
                                <span className="font-medium">Save for Later</span>
                            </button>

                            {/* Remove Button - Mobile */}
                            <button
                                onClick={handleRemove}
                                className="md:hidden flex items-center space-x-2 caption-text text-muted-foreground hover:text-error transition-smooth focus-ring rounded-md px-3 py-2"
                            >
                                <Icon name="TrashIcon" size={16} />
                                <span className="font-medium">Remove</span>
                            </button>
                        </div>
                    </div>

                    {/* Delivery Estimate */}
                    <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-border">
                        <Icon name="TruckIcon" size={16} className="text-success" />
                        <p className="caption-text text-muted-foreground">
                            Estimated delivery: <span className="text-foreground font-medium">{item.estimatedDelivery}</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartItem;