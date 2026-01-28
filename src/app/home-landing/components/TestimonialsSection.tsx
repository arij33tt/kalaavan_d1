'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Testimonial {
    id: string;
    name: string;
    location: string;
    rating: number;
    comment: string;
    image: string;
    purchasedItem: string;
}

const TestimonialsSection = () => {
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const testimonials: Testimonial[] = [
        {
            id: '1',
            name: 'Priya Sharma',
            location: 'Mumbai, Maharashtra',
            rating: 5,
            comment: 'The Madhubani painting I purchased is absolutely stunning! The intricate details and vibrant colors bring life to my living room. Knowing the story behind the artist makes it even more special.',
            image: "https://images.unsplash.com/photo-1592233688555-e16d5e98c5fa",
            purchasedItem: 'Madhubani Wall Art'
        },
        {
            id: '2',
            name: 'Rahul Verma',
            location: 'Delhi, NCR',
            rating: 5,
            comment: 'Exceptional quality and craftsmanship! The brass diya set I ordered exceeded my expectations. The packaging was beautiful, and the personal note from the artisan was a wonderful touch.',
            image: "https://images.unsplash.com/photo-1507622540635-ec4687ae7131",
            purchasedItem: 'Brass Diya Collection'
        },
        {
            id: '3',
            name: 'Anjali Patel',
            location: 'Ahmedabad, Gujarat',
            rating: 5,
            comment: 'I love supporting local artisans through Kalaa Van! The handwoven Banarasi silk saree is a masterpiece. The quality is outstanding, and I appreciate the cultural authenticity behind each product.',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_194afb234-1764672693697.png",
            purchasedItem: 'Banarasi Silk Saree'
        },
        {
            id: '4',
            name: 'Vikram Singh',
            location: 'Jaipur, Rajasthan',
            rating: 5,
            comment: 'The blue pottery vase is a conversation starter in my home! The craftsmanship is impeccable, and knowing it supports traditional artisans makes the purchase even more meaningful. Highly recommended!',
            image: "https://images.unsplash.com/photo-1699537966932-56a36a45c704",
            purchasedItem: 'Blue Pottery Vase'
        }];


    const renderStars = (rating: number) => {
        return (
            <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, index) =>
                    <Icon
                        key={index}
                        name="StarIcon"
                        variant={index < rating ? 'solid' : 'outline'}
                        size={20}
                        className={index < rating ? 'text-warning' : 'text-border'} />

                )}
            </div>);

    };

    if (!isHydrated) {
        return (
            <section className="py-20 lg:py-32 px-6 lg:px-12 bg-muted">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-foreground mb-6">
                            Customer Stories
                        </h2>
                    </div>
                </div>
            </section>);

    }

    return (
        <section className="py-20 lg:py-32 px-6 lg:px-12 bg-muted">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-foreground mb-6">
                        Customer Stories
                    </h2>
                    <p className="font-body text-lg text-muted-foreground">
                        Hear from our community of conscious consumers who celebrate handcrafted excellence
                    </p>
                </div>

                {/* Overall Rating */}
                <div className="flex flex-col items-center justify-center mb-12 p-8 bg-card rounded-lg shadow-warm-md border border-border max-w-md mx-auto">
                    <div className="flex items-center space-x-2 mb-3">
                        {renderStars(5)}
                    </div>
                    <p className="font-heading text-5xl font-bold text-foreground mb-2">
                        5.0
                    </p>
                    <p className="caption-text text-muted-foreground">
                        Based on 1,247+ verified reviews
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {testimonials.map((testimonial) =>
                        <div
                            key={testimonial.id}
                            className="bg-card rounded-lg p-8 border border-border shadow-warm-sm hover:shadow-warm-md transition-smooth">

                            {/* Rating */}
                            <div className="mb-4">{renderStars(testimonial.rating)}</div>

                            {/* Comment */}
                            <p className="font-body text-base text-foreground leading-relaxed mb-6">
                                "{testimonial.comment}"
                            </p>

                            {/* Customer Info */}
                            <div className="flex items-center space-x-4 pt-6 border-t border-border">
                                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                                    <AppImage
                                        src={testimonial.image}
                                        alt={`${testimonial.name} - satisfied customer from ${testimonial.location}`}
                                        className="w-full h-full object-cover" />

                                </div>
                                <div className="flex-1">
                                    <p className="font-body text-base font-semibold text-foreground">
                                        {testimonial.name}
                                    </p>
                                    <p className="caption-text text-muted-foreground">
                                        {testimonial.location}
                                    </p>
                                    <p className="caption-text text-primary font-medium mt-1">
                                        Purchased: {testimonial.purchasedItem}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-12 border-t border-border">
                    <div className="flex items-center space-x-3">
                        <Icon name="ShieldCheckIcon" size={32} className="text-success" />
                        <div>
                            <p className="font-body text-sm font-semibold text-foreground">
                                Verified Artisans
                            </p>
                            <p className="caption-text text-muted-foreground">
                                100% Authentic
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Icon name="TruckIcon" size={32} className="text-primary" />
                        <div>
                            <p className="font-body text-sm font-semibold text-foreground">
                                Secure Delivery
                            </p>
                            <p className="caption-text text-muted-foreground">
                                Pan-India Shipping
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Icon name="ArrowPathIcon" size={32} className="text-accent" />
                        <div>
                            <p className="font-body text-sm font-semibold text-foreground">
                                Easy Returns
                            </p>
                            <p className="caption-text text-muted-foreground">
                                7-Day Policy
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>);

};

export default TestimonialsSection;