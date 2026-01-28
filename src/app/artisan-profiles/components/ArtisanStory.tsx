import Icon from '@/components/ui/AppIcon';

interface ArtisanStoryProps {
    story: string;
    heritage: string;
    techniques: string[];
    inspiration: string;
}

const ArtisanStory = ({
    story,
    heritage,
    techniques,
    inspiration,
}: ArtisanStoryProps) => {
    return (
        <div className="bg-card rounded-lg shadow-warm-md border border-border p-8 lg:p-12">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Story Section */}
                <div>
                    <div className="flex items-center space-x-3 mb-4">
                        <Icon name="BookOpenIcon" size={28} className="text-primary" />
                        <h2 className="font-heading text-3xl font-semibold text-foreground">
                            The Artisan's Story
                        </h2>
                    </div>
                    <p className="font-body text-base text-foreground leading-relaxed content-measure">
                        {story}
                    </p>
                </div>

                {/* Heritage Section */}
                <div className="pt-6 border-t border-border">
                    <div className="flex items-center space-x-3 mb-4">
                        <Icon name="SparklesIcon" size={28} className="text-primary" />
                        <h3 className="font-heading text-2xl font-semibold text-foreground">
                            Cultural Heritage
                        </h3>
                    </div>
                    <p className="font-body text-base text-foreground leading-relaxed content-measure">
                        {heritage}
                    </p>
                </div>

                {/* Techniques Section */}
                <div className="pt-6 border-t border-border">
                    <div className="flex items-center space-x-3 mb-4">
                        <Icon name="WrenchScrewdriverIcon" size={28} className="text-primary" />
                        <h3 className="font-heading text-2xl font-semibold text-foreground">
                            Traditional Techniques
                        </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {techniques.map((technique, index) => (
                            <div
                                key={index}
                                className="flex items-start space-x-3 bg-muted rounded-lg p-4"
                            >
                                <Icon name="CheckCircleIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                                <span className="font-body text-sm text-foreground">
                                    {technique}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Inspiration Section */}
                <div className="pt-6 border-t border-border">
                    <div className="flex items-center space-x-3 mb-4">
                        <Icon name="LightBulbIcon" size={28} className="text-primary" />
                        <h3 className="font-heading text-2xl font-semibold text-foreground">
                            Sources of Inspiration
                        </h3>
                    </div>
                    <p className="font-body text-base text-foreground leading-relaxed content-measure">
                        {inspiration}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ArtisanStory;