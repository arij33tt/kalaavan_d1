'use client';

import { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ProductImage {
    id: string;
    url: string;
    alt: string;
}

interface ProductImageGalleryProps {
    images: ProductImage[];
    productName: string;
}

const ProductImageGallery = ({ images, productName }: ProductImageGalleryProps) => {
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const handlePrevious = () => {
        setSelectedImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setSelectedImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const handleThumbnailClick = (index: number) => {
        setSelectedImageIndex(index);
    };

    return (
        <div className="space-y-4">
            {/* Main Image Display */}
            <div className="relative bg-card rounded-lg overflow-hidden shadow-warm-lg border border-border">
                <div className="relative h-[500px] lg:h-[600px]">
                    <AppImage
                        src={images[selectedImageIndex].url}
                        alt={images[selectedImageIndex].alt}
                        className="w-full h-full object-cover"
                    />

                    {/* Navigation Arrows */}
                    {images.length > 1 && (
                        <>
                            <button
                                onClick={handlePrevious}
                                className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/90 hover:bg-card border border-border rounded-full p-3 shadow-warm-md hover-lift press-scale focus-ring transition-smooth"
                                aria-label="Previous image"
                            >
                                <Icon name="ChevronLeftIcon" size={24} className="text-foreground" />
                            </button>
                            <button
                                onClick={handleNext}
                                className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/90 hover:bg-card border border-border rounded-full p-3 shadow-warm-md hover-lift press-scale focus-ring transition-smooth"
                                aria-label="Next image"
                            >
                                <Icon name="ChevronRightIcon" size={24} className="text-foreground" />
                            </button>
                        </>
                    )}

                    {/* Image Counter */}
                    <div className="absolute bottom-4 right-4 bg-foreground/80 text-background px-3 py-1.5 rounded-full">
                        <span className="mono-text text-sm font-medium">
                            {selectedImageIndex + 1} / {images.length}
                        </span>
                    </div>
                </div>
            </div>

            {/* Thumbnail Grid */}
            {images.length > 1 && (
                <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                    {images.map((image, index) => (
                        <button
                            key={image.id}
                            onClick={() => handleThumbnailClick(index)}
                            className={`relative h-20 md:h-24 rounded-lg overflow-hidden border-2 transition-smooth hover-lift press-scale focus-ring ${index === selectedImageIndex
                                    ? 'border-primary shadow-warm-md'
                                    : 'border-border hover:border-muted'
                                }`}
                            aria-label={`View image ${index + 1}`}
                        >
                            <AppImage
                                src={image.url}
                                alt={image.alt}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductImageGallery;