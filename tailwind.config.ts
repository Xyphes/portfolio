import type { Config } from 'tailwindcss'

const config: Config = {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
    theme: {
        extend: {
            colors: {
                bg: 'rgb(var(--color-bg) / <alpha-value>)',
                text: 'rgb(var(--color-text) / <alpha-value>)',
            },
        },
    },
    plugins: [],
}

export default config
