import type { Config } from 'tailwindcss'

const config: Config = {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
    theme: {
        extend: {
            colors: {
                // base semantic variables used throughout the app
                bg: 'rgb(var(--color-bg) / <alpha-value>)',
                text: 'rgb(var(--color-text) / <alpha-value>)',

                // primary colors (used by components with utility classes like `bg-primary`)
                primary: 'rgb(var(--color-primary) / <alpha-value>)',
                'primary-soft': 'rgb(var(--color-primary-soft) / <alpha-value>)',

                // optional secondary / on-primary helpers
                secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
                'text-on-primary': 'rgb(var(--color-text-on-primary) / <alpha-value>)',
            },
        },
    },
    plugins: [],
}

export default config
