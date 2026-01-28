'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface ShoppingCartIndicatorProps {
    itemCount?: number;
    showLabel?: boolean;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const ShoppingCartIndicator = ({
    itemCount = 0,
    showLabel = false,
    size = 'md',
    className = '',
}: ShoppingCartIndicatorProps) => {
    const [isAnimating, setIsAnimating] = useState(false);
    const [prevCount, setPrevCount] = useState(itemCount);

    useEffect(() => {
        if (itemCount !== prevCount) {
            setIsAnimating(true);
            setPrevCount(itemCount);

            const timer = setTimeout(() => {
                setIsAnimating(false);
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [itemCount, prevCount]);

    const sizeClasses = {
        sm: 'p-1.5',
        md: 'p-2',
        lg: 'p-3',
    };

    const iconSizes = {
        sm: 20,
        md: 24,
        lg: 28,
    };

    const badgeSizes = {
        sm: 'h-4 w-4 text-[10px]',
        md: 'h-5 w-5 text-xs',
        lg: 'h-6 w-6 text-sm',
    };

    return (
        <Link
            href="/shopping-cart"
            className={`relative inline-flex items-center space-x-2 hover-lift press-scale focus-ring rounded-md ${sizeClasses[size]} ${className}`}
            aria-label={`Shopping cart with ${itemCount} items`}
        >
            <div className="relative">
                <Icon
                    name="ShoppingCartIcon"
                    size={iconSizes[size]}
                    className="text-foreground"
                />

                {itemCount > 0 && (
                    <span
                        className={`absolute -top-1 -right-1 bg-primary text-primary-foreground font-bold rounded-full flex items-center justify-center mono-text transition-smooth ${badgeSizes[size]
                            } ${isAnimating ? 'animate-pulse scale-110' : ''}`}
                    >
                        {itemCount > 99 ? '99+' : itemCount}
                    </span>
                )}
            </div>

            {showLabel && (
                <span className="hidden sm:inline-block font-body text-sm font-medium text-foreground">
                    Cart
                    {itemCount > 0 && (
                        <span className="ml-1 caption-text text-muted-foreground">
                            ({itemCount})
                        </span>
                    )}
                </span>
            )}
        </Link>
    );
};

export default ShoppingCartIndicator;