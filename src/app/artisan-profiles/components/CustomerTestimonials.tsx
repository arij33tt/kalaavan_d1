import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
    id: string;
    customerName: string;
    customerImage: string;
    customerAlt: string;
    location: string;
    rating: number;
    review: string;
    productPurchased: string;
    purchaseDate: string;
}

interface CustomerTestimonialsProps {
    testimonials: Testimonial[];
    averageRating: number;
    totalReviews: number;
}

const CustomerTestimonials = ({
    testimonials,
    averageRating,
    totalReviews,
}: CustomerTestimonialsProps) => {
    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <Icon
                key={index}
                name="StarIcon"
                size={20}
                variant={index < Math.floor(rating) ? 'solid' : 'outline'}
                className={index < Math.floor(rating) ? 'text-warning' : 'text-border'}
            />
        ));
    };

    return (
        <div className="space-y-8">
            {/* Section Header with Rating Summary */}
            <div className="text-center max-w-3xl mx-auto">
                <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-foreground mb-4">
                    Customer Reviews
                </h2>
                <div className="flex items-center justify-center space-x-4 mb-2">
                    <div className="flex items-center space-x-1">
                        {renderStars(averageRating)}
                    </div>
                    <span className="font-heading text-2xl font-bold text-foreground">
                        {averageRating.toFixed(1)}
                    </span>
                </div>
                <p className="font-body text-base text-muted-foreground">
                    Based on {totalReviews} verified purchases
                </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((testimonial) => (
                    <div
                        key={testimonial.id}
                        className="bg-card rounded-lg shadow-warm-md border border-border p-6 space-y-4 transition-smooth hover:shadow-warm-lg"
                    >
                        {/* Customer Info */}
                        <div className="flex items-center space-x-3">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                                <AppImage
                                    src={testimonial.customerImage}
                                    alt={testimonial.customerAlt}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-body text-base font-semibold text-foreground truncate">
                                    {testimonial.customerName}
                                </h3>
                                <p className="caption-text text-muted-foreground truncate">
                                    {testimonial.location}
                                </p>
                            </div>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center space-x-1">
                            {renderStars(testimonial.rating)}
                        </div>

                        {/* Review Text */}
                        <p className="font-body text-sm text-foreground leading-relaxed line-clamp-4">
                            "{testimonial.review}"
                        </p>

                        {/* Product Info */}
                        <div className="pt-4 border-t border-border space-y-1">
                            <p className="caption-text text-muted-foreground">
                                Purchased: {testimonial.productPurchased}
                            </p>
                            <p className="caption-text text-muted-foreground">
                                {testimonial.purchaseDate}
                            </p>
                        </div>

                        {/* Verified Badge */}
                        <div className="flex items-center space-x-2 text-success">
                            <Icon name="CheckBadgeIcon" size={16} />
                            <span className="caption-text font-medium">Verified Purchase</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerTestimonials;