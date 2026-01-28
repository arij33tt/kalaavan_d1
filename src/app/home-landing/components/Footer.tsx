'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const Footer = () => {
    const [currentYear, setCurrentYear] = useState<number | null>(null);

    useEffect(() => {
        setCurrentYear(new Date()?.getFullYear());
    }, []);

    const footerLinks = {
        shop: [
            { label: 'All Products', href: '/product-categories' },
            { label: 'Jewelry & Accessories', href: '/product-categories' },
            { label: 'Home Decor', href: '/product-categories' },
            { label: 'Textiles & Fabrics', href: '/product-categories' },
            { label: 'Pottery & Ceramics', href: '/product-categories' },
        ],
        about: [
            { label: 'Our Story', href: '/home-landing' },
            { label: 'Meet Artisans', href: '/artisan-profiles' },
            { label: 'Cultural Heritage', href: '/home-landing' },
            { label: 'Quality Promise', href: '/home-landing' },
        ],
        support: [
            { label: 'Contact Us', href: '/home-landing' },
            { label: 'Shipping Info', href: '/home-landing' },
            { label: 'Returns Policy', href: '/home-landing' },
            { label: 'FAQs', href: '/home-landing' },
        ],
    };

    const socialLinks = [
        {
            name: 'Instagram',
            icon: 'CameraIcon',
            href: 'https://instagram.com',
            label: 'Follow us on Instagram',
        },
        {
            name: 'LinkedIn',
            icon: 'BriefcaseIcon',
            href: 'https://linkedin.com',
            label: 'Connect on LinkedIn',
        },
        {
            name: 'Twitter',
            icon: 'ChatBubbleLeftRightIcon',
            href: 'https://twitter.com',
            label: 'Follow us on Twitter',
        },
    ];

    return (
        <footer className="bg-muted border-t border-border">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Section */}
                    <div>
                        <Link href="/home-landing" className="inline-block mb-4">
                            <div className="flex flex-col">
                                <span className="font-heading text-3xl font-bold text-primary tracking-tight">
                                    Kalaa Van
                                </span>
                                <span className="font-caption text-xs text-muted-foreground tracking-wider">
                                    Artisan Marketplace
                                </span>
                            </div>
                        </Link>
                        <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
                            Celebrating India's rich cultural heritage through authentic handcrafted products and artisan stories.
                        </p>
                        <div className="flex items-center space-x-3">
                            {socialLinks?.map((social) => (
                                <a
                                    key={social?.name}
                                    href={social?.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-smooth focus-ring"
                                    aria-label={social?.label}
                                >
                                    <Icon name={social?.icon} size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h3 className="font-body text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
                            Shop
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks?.shop?.map((link) => (
                                <li key={link?.label}>
                                    <Link
                                        href={link?.href}
                                        className="font-body text-sm text-muted-foreground hover:text-primary transition-smooth"
                                    >
                                        {link?.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* About Links */}
                    <div>
                        <h3 className="font-body text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
                            About
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks?.about?.map((link) => (
                                <li key={link?.label}>
                                    <Link
                                        href={link?.href}
                                        className="font-body text-sm text-muted-foreground hover:text-primary transition-smooth"
                                    >
                                        {link?.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h3 className="font-body text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
                            Support
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks?.support?.map((link) => (
                                <li key={link?.label}>
                                    <Link
                                        href={link?.href}
                                        className="font-body text-sm text-muted-foreground hover:text-primary transition-smooth"
                                    >
                                        {link?.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border">
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                        <p className="caption-text text-muted-foreground text-center md:text-left">
                            © {currentYear || '2026'} Kalaa Van. All rights reserved. Celebrating Indian craftsmanship.
                        </p>
                        <div className="flex items-center space-x-6">
                            <Link
                                href="/home-landing"
                                className="caption-text text-muted-foreground hover:text-primary transition-smooth"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="/home-landing"
                                className="caption-text text-muted-foreground hover:text-primary transition-smooth"
                            >
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;