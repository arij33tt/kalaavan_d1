import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface ArtisanStoryPanelProps {
    artisan: {
        name: string;
        craft: string;
        region: string;
        story: string;
        image: string;
        profileUrl: string;
        yearsOfExperience: number;
        authenticityBadges: string[];
    };
}

const ArtisanStoryPanel = ({ artisan }: ArtisanStoryPanelProps) => {
    return (
        <div className="bg-card rounded-lg shadow-warm-md border border-border overflow-hidden">
            {/* Header */}
            <div className="bg-primary/5 border-b border-border px-6 py-4">
                <h2 className="font-heading text-2xl font-semibold text-foreground flex items-center space-x-2">
                    <Icon name="UserCircleIcon" size={28} className="text-primary" />
                    <span>Meet the Artisan</span>
                </h2>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
                {/* Artisan Profile */}
                <div className="flex items-start space-x-4">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 flex-shrink-0">
                        <AppImage
                            src={artisan.image}
                            alt={`${artisan.name} - ${artisan.craft} artisan from ${artisan.region}`}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-heading text-xl font-semibold text-foreground mb-1">
                            {artisan.name}
                        </h3>
                        <p className="caption-text text-primary font-medium mb-1">{artisan.craft}</p>
                        <div className="flex items-center space-x-2 text-muted-foreground">
                            <Icon name="MapPinIcon" size={16} />
                            <span className="caption-text">{artisan.region}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-muted-foreground mt-1">
                            <Icon name="ClockIcon" size={16} />
                            <span className="caption-text">{artisan.yearsOfExperience} years of experience</span>
                        </div>
                    </div>
                </div>

                {/* Story */}
                <div>
                    <h4 className="font-body text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                        Artisan Story
                    </h4>
                    <p className="font-body text-sm text-foreground leading-relaxed">{artisan.story}</p>
                </div>

                {/* Authenticity Badges */}
                <div>
                    <h4 className="font-body text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                        Authenticity & Trust
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {artisan.authenticityBadges.map((badge, index) => (
                            <div
                                key={index}
                                className="flex items-center space-x-2 bg-success/10 border border-success/20 rounded-full px-3 py-1.5"
                            >
                                <Icon name="CheckBadgeIcon" size={16} className="text-success" />
                                <span className="caption-text text-foreground font-medium">{badge}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* View Profile Link */}
                <Link
                    href={artisan.profileUrl}
                    className="flex items-center justify-center space-x-2 w-full bg-accent text-accent-foreground py-3 rounded-md font-body text-sm font-semibold hover:bg-accent/80 transition-smooth hover-lift press-scale focus-ring"
                >
                    <span>View Full Profile</span>
                    <Icon name="ArrowRightIcon" size={16} />
                </Link>
            </div>
        </div>
    );
};

export default ArtisanStoryPanel;