'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SocialShareProps {
    productName: string;
    productUrl: string;
}

const SocialShare = ({ productName, productUrl }: SocialShareProps) => {
    const [copied, setCopied] = useState(false);

    const shareLinks = [
        {
            name: 'Instagram',
            icon: 'ShareIcon',
            url: `https://www.instagram.com/`,
            color: 'hover:text-[#E4405F]',
        },
        {
            name: 'Twitter',
            icon: 'ShareIcon',
            url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                productName
            )}&url=${encodeURIComponent(productUrl)}`,
            color: 'hover:text-[#1DA1F2]',
        },
        {
            name: 'LinkedIn',
            icon: 'ShareIcon',
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(productUrl)}`,
            color: 'hover:text-[#0A66C2]',
        },
    ];

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(productUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy link:', err);
        }
    };

    return (
        <div className="bg-card rounded-lg shadow-warm-sm border border-border p-4">
            <div className="flex items-center justify-between">
                <h3 className="font-body text-sm font-semibold text-foreground uppercase tracking-wide">
                    Share This Product
                </h3>
                <div className="flex items-center space-x-3">
                    {shareLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`hover-lift press-scale focus-ring rounded-full p-2 transition-smooth ${link.color}`}
                            aria-label={`Share on ${link.name}`}
                        >
                            <Icon name={link.icon} size={20} className="text-foreground" />
                        </a>
                    ))}
                    <button
                        onClick={handleCopyLink}
                        className="hover-lift press-scale focus-ring rounded-full p-2 transition-smooth hover:text-primary"
                        aria-label="Copy link"
                    >
                        {copied ? (
                            <Icon name="CheckIcon" size={20} className="text-success" />
                        ) : (
                            <Icon name="LinkIcon" size={20} className="text-foreground" />
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SocialShare;