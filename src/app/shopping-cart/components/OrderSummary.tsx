'use client';

import Icon from '@/components/ui/AppIcon';

interface OrderSummaryProps {
    subtotal: number;
    shipping: number;
    itemCount: number;
    onCheckout: () => void;
}

const OrderSummary = ({ subtotal, shipping, itemCount, onCheckout }: OrderSummaryProps) => {
    const total = subtotal + shipping;

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(price).replace('₹', '₹ ');
    };

    return (
        <div className="bg-card rounded-lg border border-border shadow-warm-md sticky top-28">
            <div className="p-6 border-b border-border">
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-1">
                    Order Summary
                </h3>
                <p className="caption-text text-muted-foreground">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
                </p>
            </div>

            <div className="p-6 space-y-4">
                {/* Subtotal */}
                <div className="flex items-center justify-between">
                    <span className="font-body text-base text-foreground">Subtotal</span>
                    <span className="font-body text-base font-medium text-foreground mono-text">
                        {formatPrice(subtotal)}
                    </span>
                </div>

                {/* Shipping */}
                <div className="flex items-center justify-between">
                    <span className="font-body text-base text-foreground">Shipping</span>
                    <span className="font-body text-base font-medium text-foreground mono-text">
                        {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                    </span>
                </div>

                {/* Divider */}
                <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-between">
                        <span className="font-heading text-xl font-semibold text-foreground">Total</span>
                        <span className="font-heading text-2xl font-bold text-primary mono-text">
                            {formatPrice(total)}
                        </span>
                    </div>
                </div>

                {/* Cultural Impact Message */}
                <div className="bg-accent/10 rounded-md p-4 border border-accent/20">
                    <div className="flex items-start space-x-3">
                        <Icon name="HeartIcon" size={20} className="text-accent flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="caption-text text-foreground font-medium mb-1">
                                Supporting Local Artisans
                            </p>
                            <p className="caption-text text-muted-foreground leading-relaxed">
                                Your purchase directly supports traditional craftspeople and helps preserve cultural heritage.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Checkout Button */}
                <button
                    onClick={onCheckout}
                    className="w-full bg-primary text-primary-foreground font-body text-base font-semibold py-4 rounded-md hover:bg-secondary transition-smooth focus-ring shadow-warm-sm hover:shadow-warm-md press-scale"
                >
                    Proceed to Checkout
                </button>

                {/* Trust Signals */}
                <div className="space-y-3 pt-4 border-t border-border">
                    <div className="flex items-center space-x-3">
                        <Icon name="ShieldCheckIcon" size={20} className="text-success" />
                        <span className="caption-text text-muted-foreground">Secure checkout</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Icon name="ArrowPathIcon" size={20} className="text-success" />
                        <span className="caption-text text-muted-foreground">30-day return policy</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Icon name="CheckBadgeIcon" size={20} className="text-success" />
                        <span className="caption-text text-muted-foreground">Authenticity guaranteed</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSummary;