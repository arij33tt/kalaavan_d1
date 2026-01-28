import Icon from '@/components/ui/AppIcon';

interface Specification {
    label: string;
    value: string;
    icon: string;
}

interface ProductSpecificationsProps {
    specifications: Specification[];
}

const ProductSpecifications = ({ specifications }: ProductSpecificationsProps) => {
    return (
        <div className="bg-card rounded-lg shadow-warm-md border border-border overflow-hidden">
            {/* Header */}
            <div className="bg-primary/5 border-b border-border px-6 py-4">
                <h2 className="font-heading text-2xl font-semibold text-foreground flex items-center space-x-2">
                    <Icon name="InformationCircleIcon" size={28} className="text-primary" />
                    <span>Product Specifications</span>
                </h2>
            </div>

            {/* Specifications List */}
            <div className="p-6">
                <div className="space-y-4">
                    {specifications.map((spec, index) => (
                        <div
                            key={index}
                            className="flex items-start space-x-4 pb-4 border-b border-border last:border-b-0 last:pb-0"
                        >
                            <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                <Icon name={spec.icon} size={20} className="text-primary" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-body text-sm font-semibold text-foreground mb-1 uppercase tracking-wide">
                                    {spec.label}
                                </h4>
                                <p className="font-body text-sm text-muted-foreground">{spec.value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductSpecifications;