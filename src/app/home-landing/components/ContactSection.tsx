'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormData {
    name: string;
    email: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

const ContactSection = () => {
    const [isHydrated, setIsHydrated] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        message: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', message: '' });

        setTimeout(() => {
            setSubmitSuccess(false);
        }, 5000);
    };

    const contactInfo = [
        {
            icon: 'EnvelopeIcon',
            label: 'Email',
            value: 'support@kalaavan.com',
            link: 'mailto:support@kalaavan.com',
        },
        {
            icon: 'PhoneIcon',
            label: 'Phone',
            value: '+91 98765 43210',
            link: 'tel:+919876543210',
        },
        {
            icon: 'MapPinIcon',
            label: 'Address',
            value: 'Jaipur, Rajasthan, India',
            link: null,
        },
    ];

    if (!isHydrated) {
        return (
            <section className="py-20 lg:py-32 px-6 lg:px-12 bg-background">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-foreground mb-6">
                            Get in Touch
                        </h2>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20 lg:py-32 px-6 lg:px-12 bg-background">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-foreground mb-6">
                        Get in Touch
                    </h2>
                    <p className="font-body text-lg text-muted-foreground">
                        Have questions about our artisans or products? We'd love to hear from you
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-card rounded-lg p-8 border border-border shadow-warm-md">
                        <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
                            Send us a Message
                        </h3>

                        {submitSuccess && (
                            <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-md flex items-start space-x-3">
                                <Icon
                                    name="CheckCircleIcon"
                                    size={24}
                                    className="text-success flex-shrink-0"
                                />
                                <div>
                                    <p className="font-body text-sm font-semibold text-success">
                                        Message sent successfully!
                                    </p>
                                    <p className="caption-text text-success/80 mt-1">
                                        We'll get back to you within 24-48 hours.
                                    </p>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name Field */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block font-body text-sm font-medium text-foreground mb-2"
                                >
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 bg-input border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-smooth ${errors.name ? 'border-error' : 'border-border'
                                        }`}
                                    placeholder="Enter your full name"
                                />
                                {errors.name && (
                                    <p className="mt-2 caption-text text-error flex items-center space-x-1">
                                        <Icon name="ExclamationCircleIcon" size={16} />
                                        <span>{errors.name}</span>
                                    </p>
                                )}
                            </div>

                            {/* Email Field */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block font-body text-sm font-medium text-foreground mb-2"
                                >
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 bg-input border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-smooth ${errors.email ? 'border-error' : 'border-border'
                                        }`}
                                    placeholder="your.email@example.com"
                                />
                                {errors.email && (
                                    <p className="mt-2 caption-text text-error flex items-center space-x-1">
                                        <Icon name="ExclamationCircleIcon" size={16} />
                                        <span>{errors.email}</span>
                                    </p>
                                )}
                            </div>

                            {/* Message Field */}
                            <div>
                                <label
                                    htmlFor="message"
                                    className="block font-body text-sm font-medium text-foreground mb-2"
                                >
                                    Your Message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={6}
                                    className={`w-full px-4 py-3 bg-input border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-smooth resize-none ${errors.message ? 'border-error' : 'border-border'
                                        }`}
                                    placeholder="Tell us how we can help you..."
                                />
                                {errors.message && (
                                    <p className="mt-2 caption-text text-error flex items-center space-x-1">
                                        <Icon name="ExclamationCircleIcon" size={16} />
                                        <span>{errors.message}</span>
                                    </p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full px-8 py-4 bg-primary text-primary-foreground font-body text-base font-medium rounded-md hover:bg-secondary transition-smooth focus-ring shadow-warm-md hover:shadow-warm-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
                                        <span>Sending...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Send Message</span>
                                        <Icon name="PaperAirplaneIcon" size={20} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-8">
                        <div className="bg-card rounded-lg p-8 border border-border shadow-warm-md">
                            <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
                                Contact Information
                            </h3>
                            <div className="space-y-6">
                                {contactInfo.map((info, index) => (
                                    <div key={index} className="flex items-start space-x-4">
                                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Icon name={info.icon} size={24} className="text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-body text-sm font-semibold text-foreground mb-1">
                                                {info.label}
                                            </p>
                                            {info.link ? (
                                                <a
                                                    href={info.link}
                                                    className="font-body text-base text-muted-foreground hover:text-primary transition-smooth"
                                                >
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p className="font-body text-base text-muted-foreground">
                                                    {info.value}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Business Hours */}
                        <div className="bg-card rounded-lg p-8 border border-border shadow-warm-md">
                            <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
                                Business Hours
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="font-body text-sm text-muted-foreground">
                                        Monday - Friday
                                    </span>
                                    <span className="font-body text-sm font-medium text-foreground mono-text">
                                        9:00 AM - 6:00 PM
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-body text-sm text-muted-foreground">
                                        Saturday
                                    </span>
                                    <span className="font-body text-sm font-medium text-foreground mono-text">
                                        10:00 AM - 4:00 PM
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-body text-sm text-muted-foreground">
                                        Sunday
                                    </span>
                                    <span className="font-body text-sm font-medium text-error">
                                        Closed
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="bg-card rounded-lg p-8 border border-border shadow-warm-md">
                            <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
                                Follow Us
                            </h3>
                            <div className="flex items-center space-x-4">
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth focus-ring"
                                    aria-label="Follow us on Instagram"
                                >
                                    <Icon name="CameraIcon" size={24} />
                                </a>
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth focus-ring"
                                    aria-label="Connect on LinkedIn"
                                >
                                    <Icon name="BriefcaseIcon" size={24} />
                                </a>
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth focus-ring"
                                    aria-label="Follow us on Twitter"
                                >
                                    <Icon name="ChatBubbleLeftRightIcon" size={24} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;