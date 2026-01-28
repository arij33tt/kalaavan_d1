'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ArtisanStory {
    id: string;
    name: string;
    craft: string;
    region: string;
    story: string;
    image: string;
    profileUrl: string;
}

interface ArtisanStoryCarouselProps {
    stories?: ArtisanStory[];
    autoPlay?: boolean;
    autoPlayInterval?: number;
}

const ArtisanStoryCarousel = ({
    stories = [
        {
            id: '1',
            name: 'Rajesh Kumar',
            craft: 'Blue Pottery',
            region: 'Jaipur, Rajasthan',
            story: 'Three generations of pottery mastery, preserving ancient techniques passed down through family traditions.',
            image: '/assets/images/artisan.png',
            profileUrl: '/artisan-profiles',
        },
        {
            id: '2',
            name: 'Meera Devi',
            craft: 'Handloom Weaving',
            region: 'Varanasi, Uttar Pradesh',
            story: 'Creating intricate Banarasi silk sarees with patterns that tell stories of cultural heritage and devotion.',
            image: '/assets/images/artisan.png',
            profileUrl: '/artisan-profiles',
        },
        {
            id: '3',
            name: 'Arjun Singh',
            craft: 'Wood Carving',
            region: 'Saharanpur, Uttar Pradesh',
            story: 'Transforming teak wood into elaborate sculptures using traditional tools and time-honored techniques.',
            image: '/assets/images/artisan.png',
            profileUrl: '/artisan-profiles',
        },
        {
            id: '4',
            name: 'Lakshmi Bai',
            craft: 'Madhubani Painting',
            region: 'Mithila, Bihar',
            story: 'Bringing ancient folk art to life with natural dyes and intricate patterns celebrating nature and mythology.',
            image: '/assets/images/artisan.png',
            profileUrl: '/artisan-profiles',
        },
        {
            id: '5',
            name: 'Vikram Patel',
            craft: 'Brass Metalwork',
            region: 'Moradabad, Uttar Pradesh',
            story: 'Crafting exquisite brass artifacts using traditional lost-wax casting methods perfected over decades.',
            image: '/assets/images/artisan.png',
            profileUrl: '/artisan-profiles',
        },
        {
            id: '6',
            name: 'Anita Sharma',
            craft: 'Jewelry Making',
            region: 'Jaipur, Rajasthan',
            story: 'Creating contemporary jewelry designs while honoring traditional Kundan and Meenakari techniques.',
            image: '/assets/images/artisan.png',
            profileUrl: '/artisan-profiles',
        },
    ],
    autoPlay = true,
    autoPlayInterval = 5000,
}: ArtisanStoryCarouselProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const visibleCards = {
        mobile: 1,
        tablet: 2,
        desktop: 3,
    };

    useEffect(() => {
        if (!autoPlay || isHovered) return;

        const interval = setInterval(() => {
            handleNext();
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [autoPlay, autoPlayInterval, isHovered, currentIndex]);

    const handlePrevious = () => {
        setCurrentIndex((prev) => (prev === 0 ? stories.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev === stories.length - 1 ? 0 : prev + 1));
    };

    const handleDotClick = (index: number) => {
        setCurrentIndex(index);
    };

    return (
        <div
            className="relative w-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Section Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-foreground mb-2">
                        Artisan Stories
                    </h2>
                    <p className="font-body text-base text-muted-foreground max-w-2xl">
                        Discover the makers behind the crafts, their cultural heritage, and the traditions they preserve
                    </p>
                </div>

                {/* Desktop Navigation Arrows */}
                <div className="hidden lg:flex items-center space-x-3">
                    <button
                        onClick={handlePrevious}
                        className="hover-lift press-scale focus-ring rounded-full p-3 bg-card border border-border shadow-warm-sm transition-smooth"
                        aria-label="Previous story"
                    >
                        <Icon name="ChevronLeftIcon" size={24} className="text-foreground" />
                    </button>
                    <button
                        onClick={handleNext}
                        className="hover-lift press-scale focus-ring rounded-full p-3 bg-card border border-border shadow-warm-sm transition-smooth"
                        aria-label="Next story"
                    >
                        <Icon name="ChevronRightIcon" size={24} className="text-foreground" />
                    </button>
                </div>
            </div>

            {/* Carousel Container */}
            <div className="relative overflow-hidden">
                <div
                    ref={scrollContainerRef}
                    className="flex transition-transform duration-500 ease-smooth"
                    style={{
                        transform: `translateX(-${currentIndex * (100 / visibleCards.desktop)}%)`,
                    }}
                >
                    {stories.map((story) => (
                        <div
                            key={story.id}
                            className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-3"
                        >
                            <Link
                                href={story.profileUrl}
                                className="block group focus-ring rounded-lg"
                            >
                                <div className="bg-card rounded-lg shadow-warm-md border border-border overflow-hidden transition-smooth hover:shadow-warm-lg hover:-translate-y-1">
                                    {/* Image */}
                                    <div className="relative h-64 overflow-hidden">
                                        <AppImage
                                            src={story.image}
                                            alt={`${story.name} - ${story.craft} artisan from ${story.region}`}
                                            className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />

                                        {/* Region Badge */}
                                        <div className="absolute top-4 right-4 bg-card px-3 py-1.5 rounded-full shadow-warm-sm">
                                            <span className="caption-text text-foreground font-medium">
                                                {story.region}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <h3 className="font-heading text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-smooth">
                                            {story.name}
                                        </h3>
                                        <p className="caption-text text-primary font-medium mb-3">
                                            {story.craft}
                                        </p>
                                        <p className="font-body text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                                            {story.story}
                                        </p>

                                        {/* Read More Link */}
                                        <div className="flex items-center space-x-2 mt-4 text-primary group-hover:text-secondary transition-smooth">
                                            <span className="font-body text-sm font-medium">
                                                Read Full Story
                                            </span>
                                            <Icon
                                                name="ArrowRightIcon"
                                                size={16}
                                                className="transition-smooth group-hover:translate-x-1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mobile Navigation Arrows */}
            <div className="flex lg:hidden items-center justify-center space-x-4 mt-6">
                <button
                    onClick={handlePrevious}
                    className="hover-lift press-scale focus-ring rounded-full p-3 bg-card border border-border shadow-warm-sm transition-smooth"
                    aria-label="Previous story"
                >
                    <Icon name="ChevronLeftIcon" size={20} className="text-foreground" />
                </button>
                <button
                    onClick={handleNext}
                    className="hover-lift press-scale focus-ring rounded-full p-3 bg-card border border-border shadow-warm-sm transition-smooth"
                    aria-label="Next story"
                >
                    <Icon name="ChevronRightIcon" size={20} className="text-foreground" />
                </button>
            </div>

            {/* Dot Indicators */}
            <div className="flex items-center justify-center space-x-2 mt-6">
                {stories.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`transition-smooth focus-ring rounded-full ${index === currentIndex
                            ? 'w-8 h-2 bg-primary' : 'w-2 h-2 bg-border hover:bg-muted'
                            }`}
                        aria-label={`Go to story ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default ArtisanStoryCarousel;