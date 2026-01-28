'use client';

import { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ProcessStep {
    id: string;
    title: string;
    description: string;
    image: string;
    alt: string;
    duration: string;
}

interface CraftProcessProps {
    steps: ProcessStep[];
    videoUrl?: string;
}

const CraftProcess = ({ steps, videoUrl }: CraftProcessProps) => {
    const [activeStep, setActiveStep] = useState(0);

    return (
        <div className="space-y-8">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto">
                <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-foreground mb-4">
                    The Craft Process
                </h2>
                <p className="font-body text-base text-muted-foreground">
                    Witness the journey from raw materials to finished masterpiece through traditional techniques passed down through generations
                </p>
            </div>

            {/* Video Section */}
            {videoUrl && (
                <div className="bg-card rounded-lg shadow-warm-md border border-border overflow-hidden">
                    <div className="relative h-[400px] lg:h-[500px] bg-muted flex items-center justify-center">
                        <div className="text-center space-y-4">
                            <Icon name="PlayCircleIcon" size={64} className="text-primary mx-auto" />
                            <p className="font-body text-base text-muted-foreground">
                                Video demonstration coming soon
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Process Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Steps List */}
                <div className="space-y-4">
                    {steps.map((step, index) => (
                        <button
                            key={step.id}
                            onClick={() => setActiveStep(index)}
                            className={`w-full text-left p-6 rounded-lg border-2 transition-smooth hover-lift focus-ring ${activeStep === index
                                    ? 'bg-primary/10 border-primary shadow-warm-md'
                                    : 'bg-card border-border hover:border-primary/50'
                                }`}
                        >
                            <div className="flex items-start space-x-4">
                                <div
                                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-heading text-lg font-bold transition-smooth ${activeStep === index
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted text-muted-foreground'
                                        }`}
                                >
                                    {index + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-body text-lg font-semibold text-foreground mb-1">
                                        {step.title}
                                    </h3>
                                    <p className="font-body text-sm text-muted-foreground mb-2">
                                        {step.description}
                                    </p>
                                    <div className="flex items-center space-x-2 text-primary">
                                        <Icon name="ClockIcon" size={16} />
                                        <span className="caption-text font-medium">{step.duration}</span>
                                    </div>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Active Step Image */}
                <div className="sticky top-24 h-fit">
                    <div className="bg-card rounded-lg shadow-warm-lg border border-border overflow-hidden">
                        <div className="relative h-[400px] lg:h-[500px]">
                            <AppImage
                                src={steps[activeStep].image}
                                alt={steps[activeStep].alt}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                <div className="flex items-center space-x-2 mb-2">
                                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full caption-text font-bold">
                                        Step {activeStep + 1} of {steps.length}
                                    </span>
                                </div>
                                <h3 className="font-heading text-2xl font-bold mb-2">
                                    {steps[activeStep].title}
                                </h3>
                                <p className="font-body text-sm opacity-90">
                                    {steps[activeStep].description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CraftProcess;