'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

interface NavigationItem {
    label: string;
    path: string;
    icon: string;
}

interface HeaderProps {
    cartItemCount?: number;
}

const Header = ({ cartItemCount = 0 }: HeaderProps) => {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigationItems: NavigationItem[] = [
        { label: 'Home', path: '/home-landing', icon: 'HomeIcon' },
        { label: 'Categories', path: '/product-categories', icon: 'Squares2X2Icon' },
        { label: 'Artisans', path: '/artisan-profiles', icon: 'UserGroupIcon' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-navigation transition-smooth ${isScrolled ? 'bg-card shadow-warm-md' : 'bg-background'
                    }`}
            >
                <nav className="mx-auto px-6 lg:px-12">
                    <div className="flex items-center justify-between h-20 lg:h-24">
                        {/* Logo */}
                        <Link
                            href="/home-landing"
                            className="flex items-center space-x-3 hover-lift focus-ring rounded-md"
                            onClick={closeMobileMenu}
                        >
                            <div className="flex flex-col">
                                <span className="font-heading text-2xl lg:text-3xl font-bold text-primary tracking-tight">
                                    Kalaa Van
                                </span>
                                <span className="font-caption text-xs text-muted-foreground tracking-wider">
                                    Artisan Marketplace
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navigationItems.map((item) => (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    className={`font-body text-base font-medium transition-smooth hover:text-primary focus-ring rounded-md px-3 py-2 ${pathname === item.path
                                            ? 'text-primary' : 'text-foreground'
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>

                        {/* Cart & Mobile Menu Toggle */}
                        <div className="flex items-center space-x-4">
                            {/* Cart Icon */}
                            <Link
                                href="/shopping-cart"
                                className="relative hover-lift press-scale focus-ring rounded-md p-2"
                                onClick={closeMobileMenu}
                            >
                                <Icon name="ShoppingCartIcon" size={24} className="text-foreground" />
                                {cartItemCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center mono-text">
                                        {cartItemCount > 9 ? '9+' : cartItemCount}
                                    </span>
                                )}
                            </Link>

                            {/* Mobile Menu Toggle */}
                            <button
                                onClick={toggleMobileMenu}
                                className="md:hidden hover-lift press-scale focus-ring rounded-md p-2"
                                aria-label="Toggle mobile menu"
                            >
                                <Icon
                                    name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
                                    size={24}
                                    className="text-foreground"
                                />
                            </button>
                        </div>
                    </div>
                </nav>
            </header>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-background z-dropdown md:hidden animate-fade-in"
                    style={{ top: '80px' }}
                >
                    <nav className="flex flex-col p-6 space-y-2">
                        {navigationItems.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                onClick={closeMobileMenu}
                                className={`flex items-center space-x-3 font-body text-lg font-medium transition-smooth hover:text-primary focus-ring rounded-md px-4 py-4 ${pathname === item.path
                                        ? 'text-primary bg-muted' : 'text-foreground'
                                    }`}
                            >
                                <Icon name={item.icon} size={24} />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </div>
            )}

            {/* Spacer to prevent content from hiding under fixed header */}
            <div className="h-20 lg:h-24" />
        </>
    );
};

export default Header;