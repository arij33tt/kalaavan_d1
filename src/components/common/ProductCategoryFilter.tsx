'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterOption {
    id: string;
    label: string;
    count?: number;
}

interface ProductCategoryFilterProps {
    categories?: FilterOption[];
    regions?: FilterOption[];
    priceRanges?: FilterOption[];
    onFilterChange?: (filters: FilterState) => void;
}

interface FilterState {
    selectedCategories: string[];
    selectedRegions: string[];
    selectedPriceRange: string;
    sortBy: string;
}

const ProductCategoryFilter = ({
    categories = [
        { id: 'pottery', label: 'Pottery & Ceramics', count: 124 },
        { id: 'textiles', label: 'Textiles & Fabrics', count: 89 },
        { id: 'jewelry', label: 'Jewelry & Accessories', count: 156 },
        { id: 'woodwork', label: 'Woodwork & Carving', count: 67 },
        { id: 'metalwork', label: 'Metalwork & Brass', count: 45 },
        { id: 'paintings', label: 'Paintings & Art', count: 98 },
    ],
    regions = [
        { id: 'rajasthan', label: 'Rajasthan' },
        { id: 'gujarat', label: 'Gujarat' },
        { id: 'kashmir', label: 'Kashmir' },
        { id: 'bengal', label: 'West Bengal' },
        { id: 'kerala', label: 'Kerala' },
    ],
    priceRanges = [
        { id: 'under-1000', label: 'Under ₹1,000' },
        { id: '1000-5000', label: '₹1,000 - ₹5,000' },
        { id: '5000-10000', label: '₹5,000 - ₹10,000' },
        { id: 'above-10000', label: 'Above ₹10,000' },
    ],
    onFilterChange,
}: ProductCategoryFilterProps) => {
    const [isExpanded, setIsExpanded] = useState(true);
    const [filters, setFilters] = useState<FilterState>({
        selectedCategories: [],
        selectedRegions: [],
        selectedPriceRange: '',
        sortBy: 'popularity',
    });

    const sortOptions = [
        { value: 'popularity', label: 'Most Popular' },
        { value: 'price-low', label: 'Price: Low to High' },
        { value: 'price-high', label: 'Price: High to Low' },
        { value: 'newest', label: 'Newest First' },
    ];

    const handleCategoryToggle = (categoryId: string) => {
        const newCategories = filters.selectedCategories.includes(categoryId)
            ? filters.selectedCategories.filter((id) => id !== categoryId)
            : [...filters.selectedCategories, categoryId];

        const newFilters = { ...filters, selectedCategories: newCategories };
        setFilters(newFilters);
        onFilterChange?.(newFilters);
    };

    const handleRegionToggle = (regionId: string) => {
        const newRegions = filters.selectedRegions.includes(regionId)
            ? filters.selectedRegions.filter((id) => id !== regionId)
            : [...filters.selectedRegions, regionId];

        const newFilters = { ...filters, selectedRegions: newRegions };
        setFilters(newFilters);
        onFilterChange?.(newFilters);
    };

    const handlePriceRangeChange = (rangeId: string) => {
        const newFilters = {
            ...filters,
            selectedPriceRange: filters.selectedPriceRange === rangeId ? '' : rangeId,
        };
        setFilters(newFilters);
        onFilterChange?.(newFilters);
    };

    const handleSortChange = (sortValue: string) => {
        const newFilters = { ...filters, sortBy: sortValue };
        setFilters(newFilters);
        onFilterChange?.(newFilters);
    };

    const handleClearFilters = () => {
        const clearedFilters: FilterState = {
            selectedCategories: [],
            selectedRegions: [],
            selectedPriceRange: '',
            sortBy: 'popularity',
        };
        setFilters(clearedFilters);
        onFilterChange?.(clearedFilters);
    };

    const activeFilterCount =
        filters.selectedCategories.length +
        filters.selectedRegions.length +
        (filters.selectedPriceRange ? 1 : 0);

    return (
        <div className="bg-card rounded-lg shadow-warm-sm border border-border">
            {/* Filter Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center space-x-3">
                    <Icon name="FunnelIcon" size={24} className="text-primary" />
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                        Filter Products
                    </h3>
                    {activeFilterCount > 0 && (
                        <span className="bg-primary text-primary-foreground text-xs font-bold rounded-full px-2 py-1 mono-text">
                            {activeFilterCount}
                        </span>
                    )}
                </div>

                <div className="flex items-center space-x-2">
                    {activeFilterCount > 0 && (
                        <button
                            onClick={handleClearFilters}
                            className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth focus-ring rounded-md px-3 py-1"
                        >
                            Clear All
                        </button>
                    )}
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="lg:hidden hover-lift press-scale focus-ring rounded-md p-2"
                        aria-label="Toggle filters"
                    >
                        <Icon
                            name={isExpanded ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                            size={20}
                            className="text-foreground"
                        />
                    </button>
                </div>
            </div>

            {/* Filter Content */}
            <div
                className={`transition-smooth overflow-hidden ${isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0 lg:max-h-[2000px] lg:opacity-100'
                    }`}
            >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
                    {/* Categories */}
                    <div>
                        <h4 className="font-body text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                            Craft Type
                        </h4>
                        <div className="space-y-2">
                            {categories.map((category) => (
                                <label
                                    key={category.id}
                                    className="flex items-center space-x-3 cursor-pointer group"
                                >
                                    <input
                                        type="checkbox"
                                        checked={filters.selectedCategories.includes(category.id)}
                                        onChange={() => handleCategoryToggle(category.id)}
                                        className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer"
                                    />
                                    <span className="flex-1 text-sm text-foreground group-hover:text-primary transition-smooth">
                                        {category.label}
                                    </span>
                                    {category.count && (
                                        <span className="caption-text text-muted-foreground">
                                            {category.count}
                                        </span>
                                    )}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Regions */}
                    <div>
                        <h4 className="font-body text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                            Cultural Region
                        </h4>
                        <div className="space-y-2">
                            {regions.map((region) => (
                                <label
                                    key={region.id}
                                    className="flex items-center space-x-3 cursor-pointer group"
                                >
                                    <input
                                        type="checkbox"
                                        checked={filters.selectedRegions.includes(region.id)}
                                        onChange={() => handleRegionToggle(region.id)}
                                        className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer"
                                    />
                                    <span className="text-sm text-foreground group-hover:text-primary transition-smooth">
                                        {region.label}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Price Range */}
                    <div>
                        <h4 className="font-body text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                            Price Range
                        </h4>
                        <div className="space-y-2">
                            {priceRanges.map((range) => (
                                <label
                                    key={range.id}
                                    className="flex items-center space-x-3 cursor-pointer group"
                                >
                                    <input
                                        type="radio"
                                        name="priceRange"
                                        checked={filters.selectedPriceRange === range.id}
                                        onChange={() => handlePriceRangeChange(range.id)}
                                        className="w-4 h-4 border-border text-primary focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer"
                                    />
                                    <span className="text-sm text-foreground group-hover:text-primary transition-smooth mono-text">
                                        {range.label}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Sort By */}
                    <div>
                        <h4 className="font-body text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                            Sort By
                        </h4>
                        <select
                            value={filters.sortBy}
                            onChange={(e) => handleSortChange(e.target.value)}
                            className="w-full px-4 py-3 bg-input border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-smooth cursor-pointer"
                        >
                            {sortOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCategoryFilter;