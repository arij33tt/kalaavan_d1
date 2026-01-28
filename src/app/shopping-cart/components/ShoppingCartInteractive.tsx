'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import CartItem from './CartItem';
import OrderSummary from './OrderSummary';
import EmptyCart from './EmptyCart';
import RecommendedProducts from './RecommendedProducts';

interface CartItemData {
    id: string;
    name: string;
    artisan: string;
    craft: string;
    price: number;
    quantity: number;
    image: string;
    alt: string;
    productUrl: string;
    estimatedDelivery: string;
}

interface RecommendedProduct {
    id: string;
    name: string;
    artisan: string;
    price: number;
    image: string;
    alt: string;
    productUrl: string;
}

const ShoppingCartInteractive = () => {
    const router = useRouter();
    const [isHydrated, setIsHydrated] = useState(false);
    const [cartItems, setCartItems] = useState<CartItemData[]>([
        {
            id: '1',
            name: 'Hand-Painted Blue Pottery Vase',
            artisan: 'Rajesh Kumar',
            craft: 'Blue Pottery',
            price: 3500,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1723779233298-c17f782c641f",
            alt: 'Elegant blue and white hand-painted ceramic vase with traditional floral patterns on white background',
            productUrl: '/product-details',
            estimatedDelivery: '05/02/2026'
        },
        {
            id: '2',
            name: 'Handwoven Banarasi Silk Saree',
            artisan: 'Meera Devi',
            craft: 'Handloom Weaving',
            price: 18500,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1698773751017-5cb2111f0e24",
            alt: 'Luxurious red and gold Banarasi silk saree with intricate woven patterns displayed on mannequin',
            productUrl: '/product-details',
            estimatedDelivery: '08/02/2026'
        },
        {
            id: '3',
            name: 'Carved Teak Wood Elephant Sculpture',
            artisan: 'Arjun Singh',
            craft: 'Wood Carving',
            price: 7200,
            quantity: 2,
            image: "https://images.unsplash.com/photo-1719249306813-6ad9c5d3305b",
            alt: 'Detailed hand-carved teak wood elephant sculpture with ornate decorative patterns on wooden surface',
            productUrl: '/product-details',
            estimatedDelivery: '10/02/2026'
        }]
    );

    const recommendedProducts: RecommendedProduct[] = [
        {
            id: 'rec-1',
            name: 'Madhubani Painting - Tree of Life',
            artisan: 'Lakshmi Bai',
            price: 4500,
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_13f8e641a-1764749692388.png",
            alt: 'Colorful Madhubani folk art painting featuring tree of life with birds and traditional motifs on canvas',
            productUrl: '/product-details'
        },
        {
            id: 'rec-2',
            name: 'Brass Diya Set with Peacock Design',
            artisan: 'Vikram Patel',
            price: 2800,
            image: "https://images.unsplash.com/photo-1520124972406-10a6cc122f22",
            alt: 'Set of ornate brass oil lamps with peacock motifs arranged on decorative tray',
            productUrl: '/product-details'
        },
        {
            id: 'rec-3',
            name: 'Kundan Meenakari Necklace Set',
            artisan: 'Anita Sharma',
            price: 12500,
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_113e9722d-1767719118932.png",
            alt: 'Traditional gold-plated Kundan jewelry necklace set with colorful enamel work on velvet display',
            productUrl: '/product-details'
        },
        {
            id: 'rec-4',
            name: 'Block Printed Cotton Bedspread',
            artisan: 'Ramesh Chand',
            price: 5600,
            image: "https://images.unsplash.com/photo-1693163386646-3f975f758ced",
            alt: 'Hand block-printed cotton bedspread with floral patterns in indigo blue on white fabric',
            productUrl: '/product-details'
        }];


    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const handleQuantityChange = (id: string, newQuantity: number) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const handleRemove = (id: string) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
    };

    const handleSaveForLater = (id: string) => {
        // Mock implementation - would save to user's saved items
        console.log('Saved item for later:', id);
    };

    const handleCheckout = () => {
        router.push('/home-landing');
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    };

    const calculateShipping = () => {
        const subtotal = calculateSubtotal();
        return subtotal >= 10000 ? 0 : 500;
    };

    if (!isHydrated) {
        return (
            <div className="min-h-screen bg-background">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
                    <div className="animate-pulse">
                        <div className="h-10 bg-muted rounded w-64 mb-8" />
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                {[1, 2, 3].map((i) =>
                                    <div key={i} className="h-48 bg-muted rounded-lg" />
                                )}
                            </div>
                            <div className="h-96 bg-muted rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>);

    }

    return (
        <div className="min-h-screen bg-background">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
                {cartItems.length === 0 ?
                    <EmptyCart /> :

                    <>
                        {/* Page Header */}
                        <div className="mb-8">
                            <h1 className="font-heading text-4xl lg:text-5xl font-semibold text-foreground mb-2">
                                Shopping Cart
                            </h1>
                            <p className="font-body text-base text-muted-foreground">
                                Review your selected artisan treasures
                            </p>
                        </div>

                        {/* Cart Content */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Cart Items */}
                            <div className="lg:col-span-2 space-y-6">
                                {cartItems.map((item) =>
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onQuantityChange={handleQuantityChange}
                                        onRemove={handleRemove}
                                        onSaveForLater={handleSaveForLater} />

                                )}
                            </div>

                            {/* Order Summary */}
                            <div>
                                <OrderSummary
                                    subtotal={calculateSubtotal()}
                                    shipping={calculateShipping()}
                                    itemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                                    onCheckout={handleCheckout} />

                            </div>
                        </div>

                        {/* Recommended Products */}
                        <RecommendedProducts products={recommendedProducts} />
                    </>
                }
            </div>
        </div>);

};

export default ShoppingCartInteractive;