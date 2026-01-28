'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import ArtisanHero from './ArtisanHero';
import ArtisanStory from './ArtisanStory';
import FeaturedProducts from './FeaturedProducts';
import CraftProcess from './CraftProcess';
import CustomerTestimonials from './CustomerTestimonials';
import RelatedArtisans from './RelatedArtisans';
import Icon from '@/components/ui/AppIcon';


interface ArtisanData {
    name: string;
    craft: string;
    location: string;
    region: string;
    image: string;
    alt: string;
    yearsOfExperience: number;
    followersCount: number;
    productsCount: number;
    story: string;
    heritage: string;
    techniques: string[];
    inspiration: string;
}

interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    alt: string;
    category: string;
    rating: number;
    reviewCount: number;
    inStock: boolean;
}

interface ProcessStep {
    id: string;
    title: string;
    description: string;
    image: string;
    alt: string;
    duration: string;
}

interface Testimonial {
    id: string;
    customerName: string;
    customerImage: string;
    customerAlt: string;
    location: string;
    rating: number;
    review: string;
    productPurchased: string;
    purchaseDate: string;
}

interface RelatedArtisan {
    id: string;
    name: string;
    craft: string;
    location: string;
    image: string;
    alt: string;
    productsCount: number;
    followersCount: number;
}

const ArtisanProfilesInteractive = () => {
    const [isHydrated, setIsHydrated] = useState(false);
    const [cartItemCount, setCartItemCount] = useState(3);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const artisanData: ArtisanData = {
        name: 'Rajesh Kumar',
        craft: 'Blue Pottery Master',
        location: 'Jaipur',
        region: 'Rajasthan',
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_180f58fed-1763294758256.png",
        alt: 'Middle-aged Indian man with gray beard wearing traditional white kurta working on blue pottery in workshop',
        yearsOfExperience: 35,
        followersCount: 2847,
        productsCount: 156,
        story: `Born into a family of potters in the pink city of Jaipur, Rajesh Kumar learned the ancient art of blue pottery from his grandfather at the tender age of seven. For over three decades, he has dedicated his life to preserving and innovating this rare craft that dates back to the Mughal era. His workshop in the old city has become a sanctuary where tradition meets contemporary design, creating pieces that tell stories of cultural heritage while appealing to modern sensibilities. Each piece that leaves his workshop carries not just his signature, but the legacy of generations of master craftsmen who have kept this art form alive through centuries of change.`,
        heritage: `Blue pottery is a unique craft that came to Jaipur from Persia through Mughal patronage in the 14th century. Unlike traditional pottery, it uses a special technique where the clay is mixed with quartz stone powder, Multani mitti (Fuller's earth), borax, gum, and water. The distinctive blue dye is obtained from cobalt oxide, while other colors come from natural minerals. This art form was on the verge of extinction in the 1950s until master craftsmen like Rajesh's grandfather revived it. Today, Rajesh continues this legacy, ensuring that each piece reflects the authentic techniques while incorporating contemporary designs that resonate with modern collectors and art enthusiasts worldwide.`,
        techniques: [
            'Hand-molding using traditional potter\'s wheel and ancient shaping methods',
            'Natural mineral-based glazing with cobalt oxide for signature blue color',
            'Low-temperature firing at 800-900°C in traditional wood-fired kilns',
            'Intricate hand-painting using fine brushes made from squirrel hair',
            'Multi-layer glazing technique for depth and luminosity',
            'Traditional Persian and Mughal motif patterns passed through generations'],

        inspiration: `Rajesh draws inspiration from the rich tapestry of Rajasthani culture, the intricate architecture of Jaipur's palaces, and the vibrant colors of desert sunsets. The geometric patterns of Mughal gardens, the flowing designs of traditional textiles, and the stories from ancient Persian manuscripts all find their way into his creations. He believes that every piece of pottery should tell a story—whether it's the tale of a peacock dancing in monsoon rains or the geometric precision of Islamic architecture. His recent collection was inspired by the blue tiles of the City Palace, reimagining centuries-old patterns for contemporary homes while maintaining the soul of traditional craftsmanship.`
    };

    const featuredProducts: Product[] = [
        {
            id: '1',
            name: 'Handcrafted Blue Pottery Vase with Floral Motifs',
            price: 4500,
            originalPrice: 6000,
            image: "https://images.unsplash.com/photo-1723779233298-c17f782c641f",
            alt: 'Elegant blue and white ceramic vase with intricate hand-painted floral patterns and traditional Persian motifs',
            category: 'Home Decor',
            rating: 4.8,
            reviewCount: 127,
            inStock: true
        },
        {
            id: '2',
            name: 'Traditional Blue Pottery Serving Bowl Set',
            price: 3200,
            image: "https://images.unsplash.com/photo-1665803449324-d753b0ed0098",
            alt: 'Set of three blue pottery bowls with geometric patterns in varying sizes arranged on wooden surface',
            category: 'Kitchenware',
            rating: 4.9,
            reviewCount: 89,
            inStock: true
        },
        {
            id: '3',
            name: 'Decorative Blue Pottery Wall Plate',
            price: 2800,
            originalPrice: 3500,
            image: "https://images.unsplash.com/photo-1666461819075-bed7ff91f94f",
            alt: 'Round decorative wall plate with intricate blue and white mandala design and gold accents',
            category: 'Wall Art',
            rating: 4.7,
            reviewCount: 64,
            inStock: true
        },
        {
            id: '4',
            name: 'Blue Pottery Tea Set with Tray',
            price: 5800,
            image: "https://images.unsplash.com/photo-1717253212520-cb56f11a7d99",
            alt: 'Complete tea set with teapot, four cups, and matching tray featuring traditional blue pottery designs',
            category: 'Kitchenware',
            rating: 5.0,
            reviewCount: 156,
            inStock: false
        },
        {
            id: '5',
            name: 'Miniature Blue Pottery Elephant Figurine',
            price: 1200,
            image: "https://images.unsplash.com/photo-1666521364402-3367b195dbca",
            alt: 'Small decorative elephant figurine in blue pottery with detailed hand-painted patterns and gold trim',
            category: 'Decorative Items',
            rating: 4.6,
            reviewCount: 203,
            inStock: true
        },
        {
            id: '6',
            name: 'Blue Pottery Jewelry Box with Mirror',
            price: 3600,
            originalPrice: 4200,
            image: "https://images.unsplash.com/photo-1666521366363-5690049be167",
            alt: 'Rectangular jewelry box with blue pottery exterior, intricate floral designs, and built-in mirror',
            category: 'Accessories',
            rating: 4.8,
            reviewCount: 91,
            inStock: true
        }];


    const processSteps: ProcessStep[] = [
        {
            id: '1',
            title: 'Clay Preparation',
            description: 'Mixing quartz stone powder with Multani mitti, borax, and gum to create the unique blue pottery paste',
            image: "https://images.unsplash.com/photo-1729419979811-9b881b501326",
            alt: 'Artisan hands mixing clay materials in large ceramic bowl with traditional wooden tools',
            duration: '2-3 hours'
        },
        {
            id: '2',
            title: 'Shaping & Molding',
            description: 'Hand-molding the prepared paste on traditional potter\'s wheel to create desired forms',
            image: "https://images.unsplash.com/photo-1689230231094-a8db47eed1b0",
            alt: 'Potter shaping clay vessel on spinning wheel with skilled hand movements',
            duration: '1-2 hours'
        },
        {
            id: '3',
            title: 'First Drying',
            description: 'Air-drying the molded pieces in shade for several days to achieve proper consistency',
            image: "https://images.unsplash.com/photo-1557128712-4ab4dc147a71",
            alt: 'Multiple clay pottery pieces arranged on wooden shelves drying in shaded workshop area',
            duration: '3-5 days'
        },
        {
            id: '4',
            title: 'Design & Painting',
            description: 'Hand-painting intricate patterns using fine brushes and natural mineral-based colors',
            image: "https://images.unsplash.com/photo-1723110868612-7a9ff6ed2cb7",
            alt: 'Close-up of artisan hand painting delicate blue floral patterns on white pottery surface',
            duration: '4-6 hours'
        },
        {
            id: '5',
            title: 'Glazing Process',
            description: 'Applying multiple layers of transparent glaze mixed with cobalt oxide for signature blue color',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cad4a040-1765056855887.png",
            alt: 'Artisan carefully applying glaze to painted pottery piece with soft brush',
            duration: '2-3 hours'
        },
        {
            id: '6',
            title: 'Kiln Firing',
            description: 'Low-temperature firing at 800-900°C in traditional wood-fired kiln to set the glaze',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_15b425f77-1765381782624.png",
            alt: 'Traditional brick kiln with glowing fire and pottery pieces being carefully arranged inside',
            duration: '8-10 hours'
        }];


    const testimonials: Testimonial[] = [
        {
            id: '1',
            customerName: 'Priya Sharma',
            customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1c48da832-1763299032357.png",
            customerAlt: 'Young Indian woman with long black hair wearing traditional jewelry smiling at camera',
            location: 'Mumbai, Maharashtra',
            rating: 5,
            review: 'The blue pottery vase I purchased is absolutely stunning! The craftsmanship is exceptional, and you can see the love and care that went into creating it. It has become the centerpiece of my living room, and guests always ask about it. Rajesh\'s work truly brings traditional art into modern homes beautifully.',
            productPurchased: 'Handcrafted Blue Pottery Vase',
            purchaseDate: '15/12/2025'
        },
        {
            id: '2',
            customerName: 'Arjun Patel',
            customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_195a56a22-1763296537088.png",
            customerAlt: 'Professional Indian man in his thirties with short hair wearing casual shirt',
            location: 'Ahmedabad, Gujarat',
            rating: 5,
            review: 'I bought the tea set as a gift for my parents\' anniversary, and they were thrilled! The quality is outstanding, and the traditional designs are so authentic. It\'s not just pottery; it\'s a piece of cultural heritage. Highly recommend Rajesh\'s work to anyone who appreciates fine craftsmanship.',
            productPurchased: 'Blue Pottery Tea Set',
            purchaseDate: '08/01/2026'
        },
        {
            id: '3',
            customerName: 'Meera Reddy',
            customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_19d9d7cd2-1763293467118.png",
            customerAlt: 'Middle-aged Indian woman with shoulder-length hair wearing elegant saree and traditional earrings',
            location: 'Bangalore, Karnataka',
            rating: 4,
            review: 'Beautiful serving bowls that are both functional and decorative. I use them for special occasions, and they always impress my guests. The blue color is vibrant and the patterns are intricate. My only wish is that they came in more sizes, but overall, I\'m very satisfied with my purchase.',
            productPurchased: 'Traditional Serving Bowl Set',
            purchaseDate: '22/12/2025'
        },
        {
            id: '4',
            customerName: 'Vikram Singh',
            customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_123682e34-1767527811620.png",
            customerAlt: 'Senior Indian man with gray beard wearing traditional white kurta looking dignified',
            location: 'Delhi, NCR',
            rating: 5,
            review: 'As someone who collects traditional Indian art, I can confidently say that Rajesh\'s blue pottery is among the finest I\'ve seen. The attention to detail, the quality of materials, and the authentic techniques used make each piece a treasure. I\'ve purchased multiple items and will continue to support this incredible artisan.',
            productPurchased: 'Decorative Wall Plate',
            purchaseDate: '03/01/2026'
        },
        {
            id: '5',
            customerName: 'Anjali Desai',
            customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_103f96a37-1763300628475.png",
            customerAlt: 'Young Indian woman with curly hair wearing modern outfit and minimal jewelry',
            location: 'Pune, Maharashtra',
            rating: 5,
            review: 'The jewelry box is absolutely gorgeous! The craftsmanship is impeccable, and it\'s the perfect size for my collection. I love that it has a mirror inside too. It\'s not just a storage box; it\'s a work of art that I\'m proud to display. Thank you, Rajesh, for creating such beautiful pieces!',
            productPurchased: 'Blue Pottery Jewelry Box',
            purchaseDate: '18/01/2026'
        },
        {
            id: '6',
            customerName: 'Rahul Khanna',
            customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1431c77c0-1763295549828.png",
            customerAlt: 'Young Indian man with styled hair wearing business casual attire',
            location: 'Hyderabad, Telangana',
            rating: 4,
            review: 'Bought the elephant figurine as a desk decoration, and it\'s perfect! The size is ideal, and the detailing is remarkable. It adds a touch of traditional elegance to my workspace. The only reason I\'m giving 4 stars instead of 5 is the delivery took a bit longer than expected, but the product itself is flawless.',
            productPurchased: 'Miniature Elephant Figurine',
            purchaseDate: '11/01/2026'
        }];


    const relatedArtisans: RelatedArtisan[] = [
        {
            id: '1',
            name: 'Meera Devi',
            craft: 'Handloom Weaving',
            location: 'Varanasi, UP',
            image: "https://images.unsplash.com/photo-1632110287190-7b6807b7ad2e",
            alt: 'Elderly Indian woman with gray hair in traditional saree working on handloom in workshop',
            productsCount: 89,
            followersCount: 1923
        },
        {
            id: '2',
            name: 'Arjun Singh',
            craft: 'Wood Carving',
            location: 'Saharanpur, UP',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_1579523d5-1763293623618.png",
            alt: 'Middle-aged Indian man with mustache in work clothes carving intricate patterns on wooden panel',
            productsCount: 124,
            followersCount: 2156
        },
        {
            id: '3',
            name: 'Lakshmi Bai',
            craft: 'Madhubani Painting',
            location: 'Mithila, Bihar',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_174cdd29c-1767104198656.png",
            alt: 'Young Indian woman in colorful traditional dress painting intricate Madhubani art on canvas',
            productsCount: 67,
            followersCount: 1547
        },
        {
            id: '4',
            name: 'Vikram Patel',
            craft: 'Brass Metalwork',
            location: 'Moradabad, UP',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_111b95126-1766555734553.png",
            alt: 'Young Indian man wearing safety goggles working on brass metal piece with traditional tools',
            productsCount: 98,
            followersCount: 1834
        }];


    if (!isHydrated) {
        return (
            <div className="min-h-screen bg-background">
                <Header cartItemCount={0} />
                <div className="flex items-center justify-center h-screen">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <p className="font-body text-muted-foreground">Loading artisan profile...</p>
                    </div>
                </div>
            </div>);

    }

    return (
        <div className="min-h-screen bg-background">
            <Header cartItemCount={cartItemCount} />

            <main className="smooth-scroll">
                {/* Hero Section */}
                <ArtisanHero
                    name={artisanData.name}
                    craft={artisanData.craft}
                    location={artisanData.location}
                    region={artisanData.region}
                    image={artisanData.image}
                    alt={artisanData.alt}
                    yearsOfExperience={artisanData.yearsOfExperience}
                    followersCount={artisanData.followersCount}
                    productsCount={artisanData.productsCount} />


                {/* Story Section */}
                <section className="mx-auto px-6 lg:px-12 py-16 lg:py-24">
                    <ArtisanStory
                        story={artisanData.story}
                        heritage={artisanData.heritage}
                        techniques={artisanData.techniques}
                        inspiration={artisanData.inspiration} />

                </section>

                {/* Featured Products */}
                <section className="bg-muted/30 py-16 lg:py-24">
                    <div className="mx-auto px-6 lg:px-12">
                        <FeaturedProducts
                            products={featuredProducts}
                            artisanName={artisanData.name} />

                    </div>
                </section>

                {/* Craft Process */}
                <section className="mx-auto px-6 lg:px-12 py-16 lg:py-24">
                    <CraftProcess steps={processSteps} />
                </section>

                {/* Customer Testimonials */}
                <section className="bg-muted/30 py-16 lg:py-24">
                    <div className="mx-auto px-6 lg:px-12">
                        <CustomerTestimonials
                            testimonials={testimonials}
                            averageRating={4.8}
                            totalReviews={730} />

                    </div>
                </section>

                {/* Related Artisans */}
                <section className="mx-auto px-6 lg:px-12 py-16 lg:py-24">
                    <RelatedArtisans artisans={relatedArtisans} />
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-card border-t border-border py-8">
                <div className="mx-auto px-6 lg:px-12">
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                        <p className="font-body text-sm text-muted-foreground">
                            © {new Date().getFullYear()} Kalaa Van. All rights reserved.
                        </p>
                        <div className="flex items-center space-x-6">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover-lift press-scale focus-ring rounded-md p-2"
                                aria-label="Instagram">

                                <Icon name="CameraIcon" size={20} className="text-muted-foreground hover:text-primary transition-smooth" />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover-lift press-scale focus-ring rounded-md p-2"
                                aria-label="LinkedIn">

                                <Icon name="BriefcaseIcon" size={20} className="text-muted-foreground hover:text-primary transition-smooth" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover-lift press-scale focus-ring rounded-md p-2"
                                aria-label="Twitter">

                                <Icon name="ChatBubbleLeftIcon" size={20} className="text-muted-foreground hover:text-primary transition-smooth" />
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>);

};

export default ArtisanProfilesInteractive;