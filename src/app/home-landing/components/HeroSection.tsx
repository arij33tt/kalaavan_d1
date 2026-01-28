'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface HeroImage {
    id: string;
    src: string;
    alt: string;
    title: string;
    subtitle: string;
}

interface HeroSectionProps {
    images?: HeroImage[];
    autoPlay?: boolean;
    autoPlayInterval?: number;
}

const HeroSection = ({
    images = [
        {
            id: '1',
            src: "https://img.rocket.new/generatedImages/rocket_gen_img_174cdd29c-1767104198656.png",
            alt: 'Artisan woman in traditional Indian attire carefully painting intricate Madhubani patterns on handmade pottery in warm sunlit workshop',
            title: 'Handcrafted Heritage',
            subtitle: 'Discover authentic artisan treasures with stories that span generations'
        },
        {
            id: '2',
            src: "https://img.rocket.new/generatedImages/rocket_gen_img_1282d35ac-1767591027236.png",
            alt: 'Close-up of skilled hands weaving vibrant silk threads on traditional wooden handloom creating colorful Banarasi textile patterns',
            title: 'Woven with Tradition',
            subtitle: 'Each thread tells a story of cultural mastery and timeless craftsmanship'
        },
        {
            id: '3',
            src: "https://images.unsplash.com/photo-1542989201-cbf77b5de4fe",
            alt: 'Elegant display of handcrafted brass jewelry pieces with intricate Kundan work and colorful gemstones on dark velvet surface',
            title: 'Artistry in Every Detail',
            subtitle: 'Premium handmade jewelry that celebrates Indian cultural elegance'
        },
        {
            id: '4',
            src: "https://images.unsplash.com/photo-1516547375098-9efa2ae4f0c6",
            alt: 'Traditional blue pottery vases with white floral patterns arranged on rustic wooden shelf in artisan workshop with natural lighting',
            title: 'Timeless Pottery',
            subtitle: 'Ancient techniques preserved through generations of master potters'
        }],

    autoPlay = true,
    autoPlayInterval = 5000
}: HeroSectionProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        if (!autoPlay || !isHydrated) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => prev === images.length - 1 ? 0 : prev + 1);
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [autoPlay, autoPlayInterval, currentIndex, images.length, isHydrated]);

    const handlePrevious = () => {
        setCurrentIndex((prev) => prev === 0 ? images.length - 1 : prev - 1);
    };

    const handleNext = () => {
        setCurrentIndex((prev) => prev === images.length - 1 ? 0 : prev + 1);
    };

    const handleDotClick = (index: number) => {
        setCurrentIndex(index);
    };

    if (!isHydrated) {
        return (
            <section className="relative h-screen w-full overflow-hidden">
                <div className="absolute inset-0">
                    <AppImage
                        src={images[0].src}
                        alt={images[0].alt}
                        className="w-full h-full object-cover"
                        priority />

                    <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/20 to-foreground/60" />
                </div>
            </section>);

    }

    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Image Carousel */}
            <div className="absolute inset-0">
                {images.map((image, index) =>
                    <div
                        key={image.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`
                        }>

                        <AppImage
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-full object-cover"
                            priority={index === 0} />

                        <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/20 to-foreground/60" />
                    </div>
                )}
            </div>

            {/* Content Overlay */}
            <div className="relative h-full flex flex-col justify-between px-6 lg:px-12 py-12">
                {/* Hero Text - Center */}
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center max-w-4xl animate-fade-in">
                        <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg">
                            {images[currentIndex].title}
                        </h1>
                        <p className="font-body text-xl md:text-2xl text-white/95 max-w-2xl mx-auto drop-shadow-md">
                            {images[currentIndex].subtitle}
                        </p>
                    </div>
                </div>

                {/* Shop Now Button - Bottom Left */}
                <div className="flex items-end justify-between">
                    <Link
                        href="/product-categories"
                        className="group inline-flex items-center space-x-3 px-8 py-4 bg-transparent border-2 border-white text-white font-body text-lg font-medium rounded-md hover:bg-white hover:text-foreground transition-smooth focus-ring shadow-warm-lg">

                        <span>Shop Now</span>
                        <Icon
                            name="ArrowRightIcon"
                            size={20}
                            className="transition-smooth group-hover:translate-x-1" />

                    </Link>

                    {/* Navigation Arrows - Bottom Right */}
                    <div className="hidden md:flex items-center space-x-3">
                        <button
                            onClick={handlePrevious}
                            className="hover-lift press-scale focus-ring rounded-full p-3 bg-white/20 backdrop-blur-sm border border-white/30 transition-smooth hover:bg-white/30"
                            aria-label="Previous image">

                            <Icon name="ChevronLeftIcon" size={24} className="text-white" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="hover-lift press-scale focus-ring rounded-full p-3 bg-white/20 backdrop-blur-sm border border-white/30 transition-smooth hover:bg-white/30"
                            aria-label="Next image">

                            <Icon name="ChevronRightIcon" size={24} className="text-white" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Dot Indicators - Bottom Center */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-3">
                {images.map((_, index) =>
                    <button
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`transition-smooth focus-ring rounded-full ${index === currentIndex ?
                                'w-10 h-2 bg-white' : 'w-2 h-2 bg-white/50 hover:bg-white/70'}`
                        }
                        aria-label={`Go to image ${index + 1}`} />

                )}
            </div>
        </section>);

};

export default HeroSection;