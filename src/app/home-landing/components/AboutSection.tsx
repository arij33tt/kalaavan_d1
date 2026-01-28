import Icon from '@/components/ui/AppIcon';

const AboutSection = () => {
    const features = [
        {
            icon: 'SparklesIcon',
            title: 'Authentic Craftsmanship',
            description: 'Every piece is handmade by skilled artisans using traditional techniques passed down through generations.',
        },
        {
            icon: 'HeartIcon',
            title: 'Cultural Heritage',
            description: 'Support the preservation of ancient Indian art forms and help sustain local artisan communities.',
        },
        {
            icon: 'ShieldCheckIcon',
            title: 'Quality Assured',
            description: 'Each product undergoes rigorous quality checks to ensure you receive only the finest handcrafted items.',
        },
        {
            icon: 'GlobeAltIcon',
            title: 'Story-Driven Commerce',
            description: 'Connect with the makers and understand the cultural significance behind every unique creation.',
        },
    ];

    return (
        <section className="py-20 lg:py-32 px-6 lg:px-12 bg-background">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-foreground mb-6">
                        Supporting Local Makers
                    </h2>
                    <p className="font-body text-lg text-muted-foreground leading-relaxed">
                        Kalaa Van bridges the gap between traditional Indian artisans and conscious consumers worldwide. We believe every handcrafted product carries a story of cultural heritage, skilled craftsmanship, and the dedication of makers who preserve ancient art forms. By choosing artisan-made products, you directly support local communities and help sustain centuries-old traditions for future generations.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features?.map((feature, index) => (
                        <div
                            key={index}
                            className="group bg-card rounded-lg p-6 border border-border shadow-warm-sm hover:shadow-warm-md transition-smooth hover:-translate-y-1"
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                                    <Icon
                                        name={feature?.icon}
                                        size={32}
                                        className="text-primary"
                                    />
                                </div>
                                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                                    {feature?.title}
                                </h3>
                                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                                    {feature?.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <p className="font-body text-base text-muted-foreground mb-6">
                        Join us in celebrating India's rich cultural heritage through authentic handcrafted products
                    </p>
                    <a
                        href="/artisan-profiles"
                        className="inline-flex items-center space-x-2 px-8 py-4 bg-primary text-primary-foreground font-body text-base font-medium rounded-md hover:bg-secondary transition-smooth focus-ring shadow-warm-md hover:shadow-warm-lg"
                    >
                        <span>Meet Our Artisans</span>
                        <Icon name="ArrowRightIcon" size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;