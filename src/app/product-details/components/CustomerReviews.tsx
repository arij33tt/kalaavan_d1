import Icon from '@/components/ui/AppIcon';

interface Review {
    id: string;
    customerName: string;
    rating: number;
    date: string;
    comment: string;
    verified: boolean;
}

interface CustomerReviewsProps {
    reviews: Review[];
    averageRating: number;
    totalReviews: number;
}

const CustomerReviews = ({ reviews, averageRating, totalReviews }: CustomerReviewsProps) => {
    const renderStars = (rating: number) => {
        return (
            <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Icon
                        key={star}
                        name="StarIcon"
                        size={16}
                        variant={star <= rating ? 'solid' : 'outline'}
                        className={star <= rating ? 'text-warning' : 'text-border'}
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="bg-card rounded-lg shadow-warm-md border border-border overflow-hidden">
            {/* Header */}
            <div className="bg-primary/5 border-b border-border px-6 py-4">
                <div className="flex items-center justify-between">
                    <h2 className="font-heading text-2xl font-semibold text-foreground flex items-center space-x-2">
                        <Icon name="StarIcon" size={28} className="text-warning" variant="solid" />
                        <span>Customer Reviews</span>
                    </h2>
                    <div className="text-right">
                        <div className="flex items-center space-x-2">
                            <span className="font-heading text-2xl font-bold text-foreground mono-text">
                                {averageRating.toFixed(1)}
                            </span>
                            {renderStars(Math.round(averageRating))}
                        </div>
                        <p className="caption-text text-muted-foreground mt-1">
                            Based on {totalReviews} reviews
                        </p>
                    </div>
                </div>
            </div>

            {/* Reviews List */}
            <div className="p-6 space-y-6">
                {reviews.map((review) => (
                    <div key={review.id} className="pb-6 border-b border-border last:border-b-0 last:pb-0">
                        <div className="flex items-start justify-between mb-3">
                            <div>
                                <div className="flex items-center space-x-2 mb-1">
                                    <h4 className="font-body text-base font-semibold text-foreground">
                                        {review.customerName}
                                    </h4>
                                    {review.verified && (
                                        <div className="flex items-center space-x-1 bg-success/10 border border-success/20 rounded-full px-2 py-0.5">
                                            <Icon name="CheckBadgeIcon" size={14} className="text-success" />
                                            <span className="caption-text text-success font-medium text-xs">
                                                Verified Purchase
                                            </span>
                                        </div>
                                    )}
                                </div>
                                {renderStars(review.rating)}
                            </div>
                            <span className="caption-text text-muted-foreground">{review.date}</span>
                        </div>
                        <p className="font-body text-sm text-foreground leading-relaxed">{review.comment}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerReviews;