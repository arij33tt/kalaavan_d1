'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ArtisanHeroProps {
    name: string;
    craft: string;
    location: string;
    region: string;
    image: string;
    alt: string;
    yearsOfExperience: number;
    followersCount: number;
    productsCount: number;
}

const ArtisanHero = ({
    name,
    craft,
    location,
    region,
    image,
    alt,
    yearsOfExperience,
    followersCount,
    productsCount,
}: ArtisanHeroProps) => {
    const [isHydrated, setIsHydrated] = useState(false);
    const [isFollowing, setIsFollowing] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const handleFollowToggle = () => {
        if (!isHydrated) return;
        setIsFollowing(!isFollowing);
    };

    const handleShare = () => {
        if (!isHydrated || typeof navigator === 'undefined') return;

        if (navigator.share) {
            navigator.share({
                title: `${name} - ${craft}`,
                text: `Discover ${name}'s beautiful ${craft} on Kalaa Van`,
                url: window.location.href,
            }).catch(() => { });
        }
    };

    return (
        <div className="relative w-full bg-gradient-to-b from-muted/30 to-background">
            <div className="mx-auto px-6 lg:px-12 py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Artisan Portrait */}
                    <div className="relative">
                        <div className="relative h-[400px] lg:h-[600px] rounded-lg overflow-hidden shadow-warm-xl">
                            <AppImage
                                src={image}
                                alt={alt}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />

                            {/* Cultural Badge */}
                            <div className="absolute top-6 right-6 bg-card/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-warm-md">
                                <div className="flex items-center space-x-2">
                                    <Icon name="CheckBadgeIcon" size={20} className="text-primary" />
                                    <span className="caption-text text-foreground font-semibold">
                                        Verified Artisan
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Stats Bar */}
                        <div className="grid grid-cols-3 gap-4 mt-6">
                            <div className="bg-card rounded-lg p-4 text-center shadow-warm-sm border border-border">
                                <p className="font-heading text-2xl font-bold text-primary">
                                    {yearsOfExperience}+
                                </p>
                                <p className="caption-text text-muted-foreground mt-1">
                                    Years Experience
                                </p>
                            </div>
                            <div className="bg-card rounded-lg p-4 text-center shadow-warm-sm border border-border">
                                <p className="font-heading text-2xl font-bold text-primary">
                                    {followersCount}
                                </p>
                                <p className="caption-text text-muted-foreground mt-1">
                                    Followers
                                </p>
                            </div>
                            <div className="bg-card rounded-lg p-4 text-center shadow-warm-sm border border-border">
                                <p className="font-heading text-2xl font-bold text-primary">
                                    {productsCount}
                                </p>
                                <p className="caption-text text-muted-foreground mt-1">
                                    Products
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Artisan Information */}
                    <div className="space-y-6">
                        <div>
                            <h1 className="font-heading text-4xl lg:text-5xl font-bold text-foreground mb-3">
                                {name}
                            </h1>
                            <p className="font-body text-xl text-primary font-semibold mb-2">
                                {craft}
                            </p>
                            <div className="flex items-center space-x-2 text-muted-foreground">
                                <Icon name="MapPinIcon" size={20} />
                                <span className="font-body text-base">
                                    {location}, {region}
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-4">
                            <button
                                onClick={handleFollowToggle}
                                disabled={!isHydrated}
                                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-body font-semibold transition-smooth hover-lift press-scale focus-ring ${isFollowing
                                        ? 'bg-muted text-foreground border-2 border-border'
                                        : 'bg-primary text-primary-foreground'
                                    }`}
                            >
                                <Icon
                                    name={isFollowing ? 'CheckIcon' : 'PlusIcon'}
                                    size={20}
                                />
                                <span>{isFollowing ? 'Following' : 'Follow Artisan'}</span>
                            </button>

                            <button
                                onClick={handleShare}
                                disabled={!isHydrated}
                                className="flex items-center space-x-2 px-6 py-3 rounded-lg font-body font-semibold bg-card text-foreground border-2 border-border transition-smooth hover-lift press-scale focus-ring"
                            >
                                <Icon name="ShareIcon" size={20} />
                                <span>Share Profile</span>
                            </button>
                        </div>

                        {/* Social Media Links */}
                        <div className="pt-4 border-t border-border">
                            <p className="caption-text text-muted-foreground mb-3 uppercase tracking-wide">
                                Connect with {name.split(' ')[0]}
                            </p>
                            <div className="flex items-center space-x-4">
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover-lift press-scale focus-ring rounded-md p-2"
                                    aria-label="Instagram profile"
                                >
                                    <Icon name="CameraIcon" size={24} className="text-foreground" />
                                </a>
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover-lift press-scale focus-ring rounded-md p-2"
                                    aria-label="Facebook profile"
                                >
                                    <Icon name="UserGroupIcon" size={24} className="text-foreground" />
                                </a>
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover-lift press-scale focus-ring rounded-md p-2"
                                    aria-label="Twitter profile"
                                >
                                    <Icon name="ChatBubbleLeftIcon" size={24} className="text-foreground" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArtisanHero;