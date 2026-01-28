'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import ProductCategoryFilter from '@/components/common/ProductCategoryFilter';
import CategoryHero from './CategoryHero';
import CategoryCard from './CategoryCard';
import FeaturedArtisanSection from './FeaturedArtisanSection';

interface Category {
    id: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    productCount: number;
    culturalRegion: string;
    href: string;
    tags: string[];
}

interface FeaturedArtisan {
    id: string;
    name: string;
    craft: string;
    region: string;
    story: string;
    image: string;
    imageAlt: string;
    profileUrl: string;
}

interface FilterState {
    selectedCategories: string[];
    selectedRegions: string[];
    selectedPriceRange: string;
    sortBy: string;
}

const ProductCategoriesInteractive = () => {
    const [isHydrated, setIsHydrated] = useState(false);
    const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const categories: Category[] = [
        {
            id: 'jewelry',
            title: 'Jewelry & Accessories',
            description: 'Exquisite handcrafted jewelry featuring traditional Kundan, Meenakari, and temple designs passed down through generations of master craftsmen',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f2a7827c-1767899904441.png",
            imageAlt: 'Traditional Indian gold jewelry with intricate Kundan work and red gemstones on dark velvet background',
            productCount: 156,
            culturalRegion: 'Rajasthan',
            href: '/product-details',
            tags: ['jewelry', 'rajasthan']
        },
        {
            id: 'home-decor',
            title: 'Home Decor',
            description: 'Transform your living spaces with authentic Indian home decor pieces including brass lamps, carved wooden panels, and hand-painted wall art',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d765d2aa-1764746854300.png",
            imageAlt: 'Elegant brass oil lamp with intricate floral patterns placed on wooden carved table with traditional Indian textile',
            productCount: 203,
            culturalRegion: 'Kerala',
            href: '/product-details',
            tags: ['home-decor', 'kerala']
        },
        {
            id: 'art-pieces',
            title: 'Art Pieces',
            description: 'Original paintings and art pieces showcasing Madhubani, Warli, and Pattachitra styles that tell stories of mythology and rural life',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_174cdd29c-1767104198656.png",
            imageAlt: 'Colorful Madhubani painting depicting woman in traditional attire with intricate geometric patterns and nature motifs',
            productCount: 98,
            culturalRegion: 'Bihar',
            href: '/product-details',
            tags: ['paintings', 'bengal']
        },
        {
            id: 'textiles',
            title: 'Textiles & Fabrics',
            description: 'Luxurious handwoven textiles including Banarasi silk sarees, Pashmina shawls, and block-printed fabrics using natural dyes',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_1472c9a1c-1768110970173.png",
            imageAlt: 'Rich burgundy Banarasi silk saree with golden zari work displaying intricate floral and paisley patterns',
            productCount: 189,
            culturalRegion: 'Varanasi',
            href: '/product-details',
            tags: ['textiles', 'kashmir']
        },
        {
            id: 'pottery',
            title: 'Pottery & Ceramics',
            description: 'Handcrafted pottery and ceramic pieces featuring blue pottery, terracotta sculptures, and traditional earthenware with cultural motifs',
            image: "https://images.unsplash.com/photo-1617824496324-37ca560972d8",
            imageAlt: 'Blue pottery vase with white floral patterns and turquoise glaze on rustic wooden surface',
            productCount: 124,
            culturalRegion: 'Jaipur',
            href: '/product-details',
            tags: ['pottery', 'rajasthan']
        },
        {
            id: 'fashion',
            title: 'Fashion & Clothing',
            description: 'Contemporary fashion pieces blending traditional craftsmanship with modern design, including embroidered kurtas and handloom garments',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a15cecc6-1766283014372.png",
            imageAlt: 'Elegant cream colored kurta with intricate thread embroidery and mirror work on mannequin',
            productCount: 167,
            culturalRegion: 'Gujarat',
            href: '/product-details',
            tags: ['textiles', 'gujarat']
        }];


    const featuredArtisans: FeaturedArtisan[] = [
        {
            id: '1',
            name: 'Rajesh Kumar',
            craft: 'Blue Pottery',
            region: 'Jaipur',
            story: 'Three generations of pottery mastery, preserving ancient techniques passed down through family traditions.',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_180f58fed-1763294758256.png",
            imageAlt: 'Middle-aged Indian man with gray beard wearing traditional white kurta in pottery workshop',
            profileUrl: '/artisan-profiles'
        },
        {
            id: '2',
            name: 'Meera Devi',
            craft: 'Handloom Weaving',
            region: 'Varanasi',
            story: 'Creating intricate Banarasi silk sarees with patterns that tell stories of cultural heritage and devotion.',
            image: "https://images.unsplash.com/photo-1730432447763-3f4521525547",
            imageAlt: 'Indian woman in red saree working on traditional handloom with colorful silk threads',
            profileUrl: '/artisan-profiles'
        },
        {
            id: '3',
            name: 'Arjun Singh',
            craft: 'Wood Carving',
            region: 'Saharanpur',
            story: 'Transforming teak wood into elaborate sculptures using traditional tools and time-honored techniques.',
            image: "https://images.unsplash.com/photo-1606077089838-0ac4a27fc96f",
            imageAlt: 'Young Indian craftsman in blue shirt carefully carving intricate patterns on wooden panel',
            profileUrl: '/artisan-profiles'
        }];


    useEffect(() => {
        if (isHydrated) {
            setFilteredCategories(categories);
        }
    }, [isHydrated]);

    const handleFilterChange = (filters: FilterState) => {
        if (!isHydrated) return;

        let filtered = [...categories];

        // Filter by categories
        if (filters.selectedCategories.length > 0) {
            filtered = filtered.filter((category) =>
                filters.selectedCategories.some((selectedCat) =>
                    category.tags.includes(selectedCat)
                )
            );
        }

        // Filter by regions
        if (filters.selectedRegions.length > 0) {
            filtered = filtered.filter((category) =>
                filters.selectedRegions.some((region) =>
                    category.tags.includes(region)
                )
            );
        }

        // Sort
        switch (filters.sortBy) {
            case 'price-low':
                filtered.sort((a, b) => a.productCount - b.productCount);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.productCount - a.productCount);
                break;
            case 'newest':
                filtered.reverse();
                break;
            default:
                // popularity - keep original order
                break;
        }

        setFilteredCategories(filtered);
    };

    if (!isHydrated) {
        return (
            <div className="min-h-screen bg-background">
                <Header cartItemCount={0} />
                <CategoryHero totalCategories={6} totalProducts={937} />
                <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
                    <div className="animate-pulse space-y-8">
                        <div className="h-32 bg-muted rounded-lg" />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3, 4, 5, 6].map((i) =>
                                <div key={i} className="h-96 bg-muted rounded-lg" />
                            )}
                        </div>
                    </div>
                </div>
            </div>);

    }

    const totalProducts = categories.reduce((sum, cat) => sum + cat.productCount, 0);

    return (
        <div className="min-h-screen bg-background">
            <Header cartItemCount={3} />

            <CategoryHero totalCategories={categories.length} totalProducts={totalProducts} />

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
                {/* Filter Section */}
                <div className="mb-12">
                    <ProductCategoryFilter onFilterChange={handleFilterChange} />
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {filteredCategories.map((category) =>
                        <CategoryCard key={category.id} {...category} />
                    )}
                </div>

                {/* No Results Message */}
                {filteredCategories.length === 0 &&
                    <div className="text-center py-16">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                            <span className="text-3xl">🔍</span>
                        </div>
                        <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">
                            No Categories Found
                        </h3>
                        <p className="font-body text-muted-foreground">
                            Try adjusting your filters to see more results
                        </p>
                    </div>
                }
            </main>

            {/* Featured Artisans Section */}
            <FeaturedArtisanSection artisans={featuredArtisans} />

            {/* Footer */}
            <footer className="bg-muted/50 border-t border-border py-8 mt-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                        <p className="font-body text-sm text-muted-foreground">
                            © {new Date().getFullYear()} Kalaa Van. All rights reserved.
                        </p>
                        <div className="flex items-center space-x-6">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-smooth focus-ring rounded-md"
                                aria-label="Instagram">

                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-smooth focus-ring rounded-md"
                                aria-label="LinkedIn">

                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-smooth focus-ring rounded-md"
                                aria-label="Twitter">

                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>);

};

export default ProductCategoriesInteractive;