import React from 'react'
import { useTheme } from './ThemeProvider'

export const ThemeControls: React.FC = () => {
    const { primaryColor, setPrimaryColor } = useTheme()

    return (
        <div className="flex items-center gap-2 text-xs">
            <span className="hidden sm:inline text-[rgb(var(--color-text))/0.7]">Couleur</span>
            <input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="h-6 w-6 cursor-pointer rounded border border-slate-300 bg-transparent p-0"
            />
        </div>
    )
}
