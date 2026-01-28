/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        container: {
            center: true,
            padding: {
                DEFAULT: '1rem',
                sm: '2rem',
                lg: '4rem',
                xl: '5rem',
                '2xl': '6rem',
            },
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            colors: {
                border: 'var(--color-border)', // primary-15
                input: 'var(--color-input)', // light-gray
                ring: 'var(--color-ring)', // peru
                background: 'var(--color-background)', // warm-ivory
                foreground: 'var(--color-foreground)', // dark-brown
                primary: {
                    DEFAULT: 'var(--color-primary)', // saddle-brown
                    foreground: 'var(--color-primary-foreground)', // white
                },
                secondary: {
                    DEFAULT: 'var(--color-secondary)', // chocolate
                    foreground: 'var(--color-secondary-foreground)', // white
                },
                accent: {
                    DEFAULT: 'var(--color-accent)', // peru
                    foreground: 'var(--color-accent-foreground)', // dark-brown
                },
                destructive: {
                    DEFAULT: 'var(--color-destructive)', // firebrick
                    foreground: 'var(--color-destructive-foreground)', // white
                },
                success: {
                    DEFAULT: 'var(--color-success)', // forest-green
                    foreground: 'var(--color-success-foreground)', // white
                },
                warning: {
                    DEFAULT: 'var(--color-warning)', // dark-orange
                    foreground: 'var(--color-warning-foreground)', // white
                },
                error: {
                    DEFAULT: 'var(--color-error)', // firebrick
                    foreground: 'var(--color-error-foreground)', // white
                },
                muted: {
                    DEFAULT: 'var(--color-muted)', // light-gray
                    foreground: 'var(--color-muted-foreground)', // medium-brown
                },
                card: {
                    DEFAULT: 'var(--color-card)', // light-gray
                    foreground: 'var(--color-card-foreground)', // dark-brown
                },
                popover: {
                    DEFAULT: 'var(--color-popover)', // light-gray
                    foreground: 'var(--color-popover-foreground)', // dark-brown
                },
            },
            fontFamily: {
                heading: ['var(--font-heading)', 'serif'],
                body: ['var(--font-body)', 'sans-serif'],
                caption: ['var(--font-caption)', 'sans-serif'],
                mono: ['var(--font-mono)', 'monospace'],
            },
            fontSize: {
                'heading-1': ['2.75rem', { lineHeight: '1.2', fontWeight: '600' }],
                'heading-2': ['2.25rem', { lineHeight: '1.25', fontWeight: '600' }],
                'heading-3': ['1.75rem', { lineHeight: '1.3', fontWeight: '500' }],
                'heading-4': ['1.375rem', { lineHeight: '1.4', fontWeight: '500' }],
                'heading-5': ['1.25rem', { lineHeight: '1.5', fontWeight: '500' }],
                'body-base': ['1rem', { lineHeight: '1.6' }],
                'caption': ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.025em' }],
            },
            spacing: {
                'xs': 'var(--spacing-xs)',
                'sm': 'var(--spacing-sm)',
                'md': 'var(--spacing-md)',
                'lg': 'var(--spacing-lg)',
                'xl': 'var(--spacing-xl)',
                '2xl': 'var(--spacing-2xl)',
            },
            borderRadius: {
                'sm': 'var(--radius-sm)',
                'md': 'var(--radius-md)',
                'lg': 'var(--radius-lg)',
                'xl': 'var(--radius-xl)',
            },
            boxShadow: {
                'warm-sm': 'var(--shadow-sm)',
                'warm-md': 'var(--shadow-md)',
                'warm-lg': 'var(--shadow-lg)',
                'warm-xl': 'var(--shadow-xl)',
                'warm-2xl': 'var(--shadow-2xl)',
            },
            transitionTimingFunction: {
                'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            },
            transitionDuration: {
                'smooth': '250ms',
            },
            keyframes: {
                'fade-in': {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'slide-in-right': {
                    '0%': { transform: 'translateX(100%)' },
                    '100%': { transform: 'translateX(0)' },
                },
                'slide-out-right': {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(100%)' },
                },
                'pulse-gentle': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.8' },
                },
            },
            animation: {
                'fade-in': 'fade-in 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                'slide-in-right': 'slide-in-right 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                'slide-out-right': 'slide-out-right 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                'pulse-gentle': 'pulse-gentle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            zIndex: {
                'base': '0',
                'card': '1',
                'dropdown': '50',
                'navigation': '100',
                'modal': '200',
                'toast': '300',
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}