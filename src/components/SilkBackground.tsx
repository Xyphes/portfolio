// src/components/SilkBackground.tsx
import React from 'react'
import { useTheme } from './ThemeProvider'

// Simple blurred gradient background that uses the CSS variables (no external dependency).
export const SilkBackground: React.FC = () => {
    // keep hook to ensure we re-render when color changes (primaryColor is a hex string stored in context)
    const { primaryColor } = useTheme()

    return (
        <div className="fixed inset-0 -z-10 pointer-events-none">
            {/* two blurred radial gradients using the CSS variables so changing the color updates them */}
            <div
                aria-hidden
                className="w-full h-full filter blur-3xl"
                style={{
                    background:
                        'radial-gradient(25% 25% at 10% 20%, rgb(var(--color-primary) / 0.18), transparent 18%),' +
                        'radial-gradient(30% 30% at 80% 75%, rgb(var(--color-primary-soft) / 0.12), transparent 25%)',
                    mixBlendMode: 'overlay',
                }}
            />
        </div>
    )
}
