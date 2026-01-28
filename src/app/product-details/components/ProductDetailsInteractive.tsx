'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProductImageGallery from './ProductImageGallery';
import ProductInfo from './ProductInfo';
import ArtisanStoryPanel from './ArtisanStoryPanel';
import ProductSpecifications from './ProductSpecifications';
import CustomerReviews from './CustomerReviews';
import RelatedProducts from './RelatedProducts';
import SocialShare from './SocialShare';

interface ProductImage {
    id: string;
    url: string;
    alt: string;
}

interface ProductVariant {
    id: string;
    name: string;
    available: boolean;
}

interface Specification {
    label: string;
    value: string;
    icon: string;
}

interface Review {
    id: string;
    customerName: string;
    rating: number;
    date: string;
    comment: string;
    verified: boolean;
}

interface RelatedProduct {
    id: string;
    name: string;
    price: number;
    image: string;
    artisan: string;
    category: string;
    url: string;
}

interface Artisan {
    name: string;
    craft: string;
    region: string;
    story: string;
    image: string;
    profileUrl: string;
    yearsOfExperience: number;
    authenticityBadges: string[];
}

const ProductDetailsInteractive = () => {
    const router = useRouter();
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const productImages: ProductImage[] = [
        {
            id: '1',
            url: '/assets/images/product-main.jpg',
            alt: 'Handcrafted blue pottery vase with intricate floral patterns in traditional Jaipur style',
        },
        {
            id: '2',
            url: '/assets/images/product-detail-1.jpg',
            alt: 'Close-up view of hand-painted floral motifs on blue pottery vase showing fine brushwork',
        },
        {
            id: '3',
            url: '/assets/images/product-detail-2.jpg',
            alt: 'Side angle of blue pottery vase displaying traditional geometric border patterns',
        },
        {
            id: '4',
            url: '/assets/images/product-detail-3.jpg',
            alt: 'Top view of blue pottery vase opening showing interior glazing and craftsmanship',
        },
        {
            id: '5',
            url: '/assets/images/product-detail-4.jpg',
            alt: 'Blue pottery vase placed on wooden table with natural lighting highlighting texture',
        },
        {
            id: '6',
            url: '/assets/images/product-detail-5.jpg',
            alt: 'Base of blue pottery vase showing artisan signature and authenticity mark',
        },
    ];

    const productVariants: ProductVariant[] = [
        { id: 'small', name: 'Small (8")', available: true },
        { id: 'medium', name: 'Medium (12")', available: true },
        { id: 'large', name: 'Large (16")', available: false },
    ];

    const specifications: Specification[] = [
        {
            label: 'Materials',
            value: 'Traditional blue pottery clay, natural mineral dyes, lead-free glaze',
            icon: 'CubeIcon',
        },
        {
            label: 'Dimensions',
            value: 'Height: 12 inches, Diameter: 6 inches, Weight: 1.2 kg',
            icon: 'Square3Stack3DIcon',
        },
        {
            label: 'Creation Time',
            value: '15-20 days of handcrafting including drying and firing process',
            icon: 'ClockIcon',
        },
        {
            label: 'Care Instructions',
            value: 'Wipe with soft dry cloth. Avoid direct sunlight and moisture. Not dishwasher safe.',
            icon: 'ShieldCheckIcon',
        },
        {
            label: 'Origin',
            value: 'Handmade in Jaipur, Rajasthan by certified artisan cooperative',
            icon: 'MapPinIcon',
        },
        {
            label: 'Packaging',
            value: 'Eco-friendly packaging with bubble wrap and sturdy corrugated box',
            icon: 'ArchiveBoxIcon',
        },
    ];

    const reviews: Review[] = [
        {
            id: '1',
            customerName: 'Priya Sharma',
            rating: 5,
            date: '15/01/2026',
            comment:
                'Absolutely stunning piece! The craftsmanship is exceptional and the colors are even more vibrant in person. It has become the centerpiece of my living room. Highly recommend supporting these talented artisans.',
            verified: true,
        },
        {
            id: '2',
            customerName: 'Amit Patel',
            rating: 5,
            date: '10/01/2026',
            comment:
                'Purchased this as a gift for my mother and she was thrilled. The packaging was excellent and the product arrived in perfect condition. The story behind the artisan makes it even more special.',
            verified: true,
        },
        {
            id: '3',
            customerName: 'Neha Gupta',
            rating: 4,
            date: '05/01/2026',
            comment:
                'Beautiful vase with authentic traditional patterns. The only reason for 4 stars instead of 5 is that it took slightly longer to arrive than expected, but the quality makes up for it.',
            verified: true,
        },
        {
            id: '4',
            customerName: 'Rajesh Kumar',
            rating: 5,
            date: '28/12/2025',
            comment:
                'This is my third purchase from Kalaa Van and I am never disappointed. The attention to detail and the cultural significance of each piece is what keeps me coming back. Excellent platform for authentic Indian crafts.',
            verified: true,
        },
    ];

    const relatedProducts: RelatedProduct[] = [
        {
            id: '1',
            name: 'Blue Pottery Decorative Plate',
            price: 2500,
            image: '/assets/images/related-1.jpg',
            artisan: 'Rajesh Kumar',
            category: 'pottery',
            url: '/product-details',
        },
        {
            id: '2',
            name: 'Hand-Painted Ceramic Bowl Set',
            price: 3200,
            image: '/assets/images/related-2.jpg',
            artisan: 'Meera Devi',
            category: 'ceramics',
            url: '/product-details',
        },
        {
            id: '3',
            name: 'Traditional Jaipur Pottery Jar',
            price: 4800,
            image: '/assets/images/related-3.jpg',
            artisan: 'Rajesh Kumar',
            category: 'pottery',
            url: '/product-details',
        },
        {
            id: '4',
            name: 'Decorative Ceramic Planter',
            price: 2800,
            image: '/assets/images/related-4.jpg',
            artisan: 'Arjun Singh',
            category: 'ceramics',
            url: '/product-details',
        },
        {
            id: '5',
            name: 'Blue Pottery Tea Set',
            price: 5500,
            image: '/assets/images/related-5.jpg',
            artisan: 'Rajesh Kumar',
            category: 'pottery',
            url: '/product-details',
        },
    ];

    const artisan: Artisan = {
        name: 'Rajesh Kumar',
        craft: 'Blue Pottery',
        region: 'Jaipur, Rajasthan',
        story:
            'Rajesh Kumar represents the third generation of master blue pottery artisans in his family. Learning the craft from his grandfather at age 12, he has spent over 35 years perfecting the traditional techniques of Jaipur blue pottery. His work combines ancient Persian-influenced designs with contemporary aesthetics, creating pieces that honor cultural heritage while appealing to modern sensibilities. Each piece is hand-molded, hand-painted, and fired using traditional methods passed down through generations.',
        image: '/assets/images/artisan-rajesh.jpg',
        profileUrl: '/artisan-profiles',
        yearsOfExperience: 35,
        authenticityBadges: ['Certified Artisan', 'Heritage Craft Award', 'Fair Trade Verified'],
    };

    const handleAddToCart = (quantity: number, variantId?: string) => {
        if (!isHydrated) return;

        const cartItem = {
            productId: 'prod-001',
            name: 'Handcrafted Blue Pottery Vase',
            price: 4500,
            quantity,
            variantId,
            image: productImages[0].url,
        };

        const existingCart = localStorage.getItem('cart');
        const cart = existingCart ? JSON.parse(existingCart) : [];
        cart.push(cartItem);
        localStorage.setItem('cart', JSON.stringify(cart));

        setTimeout(() => {
            router.push('/shopping-cart');
        }, 1500);
    };

    if (!isHydrated) {
        return (
            <div className="min-h-screen bg-background">
                <div className="mx-auto px-6 lg:px-12 py-12">
                    <div className="animate-pulse space-y-8">
                        <div className="h-96 bg-muted rounded-lg" />
                        <div className="h-64 bg-muted rounded-lg" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto px-6 lg:px-12 py-12">
            {/* Product Main Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                {/* Image Gallery */}
                <ProductImageGallery images={productImages} productName="Handcrafted Blue Pottery Vase" />

                {/* Product Info */}
                <ProductInfo
                    name="Handcrafted Blue Pottery Vase"
                    price={4500}
                    originalPrice={6000}
                    description="This exquisite blue pottery vase showcases the timeless artistry of Jaipur's traditional craftsmen. Hand-molded and hand-painted with intricate floral and geometric patterns, each piece is a unique work of art. The vibrant blue hues are achieved using natural mineral dyes, while the lead-free glaze ensures both beauty and safety. Perfect as a statement piece for your home or as a meaningful gift celebrating Indian cultural heritage."
                    culturalSignificance="Blue pottery is a traditional craft of Jaipur that dates back to the Mughal era, influenced by Persian art. The distinctive turquoise blue dye and intricate patterns represent centuries of artistic evolution. Each piece carries the legacy of master artisans who have preserved this endangered craft through generations, making it not just a decorative item but a piece of living cultural history."
                    variants={productVariants}
                    inStock={true}
                    onAddToCart={handleAddToCart}
                />
            </div>

            {/* Artisan Story */}
            <div className="mb-16">
                <ArtisanStoryPanel artisan={artisan} />
            </div>

            {/* Product Specifications */}
            <div className="mb-16">
                <ProductSpecifications specifications={specifications} />
            </div>

            {/* Customer Reviews */}
            <div className="mb-16">
                <CustomerReviews reviews={reviews} averageRating={4.8} totalReviews={127} />
            </div>

            {/* Social Share */}
            <div className="mb-16">
                <SocialShare
                    productName="Handcrafted Blue Pottery Vase - Kalaa Van"
                    productUrl={isHydrated ? window.location.href : ''}
                />
            </div>

            {/* Related Products */}
            <div>
                <RelatedProducts products={relatedProducts} />
            </div>
        </div>
    );
};

export default ProductDetailsInteractive;