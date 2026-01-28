'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import HeroSection from './HeroSection';
import ArtisanStoryCarousel from '@/components/common/ArtisanStoryCarousel';
import AboutSection from './AboutSection';
import TestimonialsSection from './TestimonialsSection';
import ContactSection from './ContactSection';
import Footer from './Footer';

const HomeLandingInteractive = () => {
    const [cartItemCount, setCartItemCount] = useState(0);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setIsHydrated(true);

        // Load cart count from localStorage
        if (typeof window !== 'undefined') {
            const savedCart = localStorage.getItem('cartItems');
            if (savedCart) {
                try {
                    const cartItems = JSON.parse(savedCart);
                    setCartItemCount(Array.isArray(cartItems) ? cartItems?.length : 0);
                } catch (error) {
                    console.error('Error loading cart:', error);
                    setCartItemCount(0);
                }
            }
        }
    }, []);

    if (!isHydrated) {
        return (
            <div className="min-h-screen bg-background">
                <Header cartItemCount={0} />
                <main>
                    <HeroSection />
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background smooth-scroll">
            <Header cartItemCount={cartItemCount} />

            <main>
                {/* Hero Section */}
                <HeroSection />

                {/* Artisan Stories Carousel */}
                <section className="py-20 lg:py-32 px-6 lg:px-12 bg-background">
                    <div className="max-w-7xl mx-auto">
                        <ArtisanStoryCarousel autoPlay autoPlayInterval={5000} />
                    </div>
                </section>

                {/* About Section */}
                <AboutSection />

                {/* Testimonials Section */}
                <TestimonialsSection />

                {/* Contact Section */}
                <ContactSection />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default HomeLandingInteractive;