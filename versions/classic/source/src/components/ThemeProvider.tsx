import React, { createContext, useContext, useEffect, useState } from 'react'

type ThemeContextValue = {
    primaryColor: string
    setPrimaryColor: (hex: string) => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

const DEFAULT_PRIMARY = '#2563eb'

function hexToRgb(hex: string): [number, number, number] {
    const clean = hex.replace('#', '')
    const bigint = parseInt(clean, 16)
    const r = (bigint >> 16) & 255
    const g = (bigint >> 8) & 255
    const b = bigint & 255
    return [r, g, b]
}

function isDarkColor(r: number, g: number, b: number): boolean {
    const lum = 0.2126 * (r / 255) + 0.7152 * (g / 255) + 0.0722 * (b / 255)
    return lum < 0.5
}

function setPrimaryCssVariables(hex: string) {
    const [r, g, b] = hexToRgb(hex)
    const root = document.documentElement

    // primary
    root.style.setProperty('--color-primary', `${r} ${g} ${b}`)

    // primary-soft
    const softR = Math.round((r + 255) / 2)
    const softG = Math.round((g + 255) / 2)
    const softB = Math.round((b + 255) / 2)
    root.style.setProperty('--color-primary-soft', `${softR} ${softG} ${softB}`)

    // secondary
    const secR = Math.round(r * 0.7)
    const secG = Math.round(g * 0.7)
    const secB = Math.round(b * 0.7)
    root.style.setProperty('--color-secondary', `${secR} ${secG} ${secB}`)

    // tertiary
    const terR = Math.round((r + 128) / 2)
    const terG = Math.round((g + 128) / 2)
    const terB = Math.round((b + 128) / 2)
    root.style.setProperty('--color-tertiary', `${terR} ${terG} ${terB}`)

    // texte global + texte sur primary
    const dark = isDarkColor(r, g, b)
    if (dark) {
        root.style.setProperty('--color-bg', `${5} ${10} ${25}`)
        root.style.setProperty('--color-text', `${241} ${245} ${249}`)
        root.style.setProperty('--color-text-on-primary', `${255} ${255} ${255}`)
    } else {
        root.style.setProperty('--color-bg', `${248} ${250} ${252}`)
        root.style.setProperty('--color-text', `${15} ${23} ${42}`)
        root.style.setProperty('--color-text-on-primary', `${15} ${23} ${42}`)
    }
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // init depuis localStorage SANS setState dans l’effet
    const [primaryColor, setPrimaryColorState] = useState(() => {
        if (typeof window === 'undefined') return DEFAULT_PRIMARY
        const saved = window.localStorage.getItem('primaryColor')
        return saved || DEFAULT_PRIMARY
    })

    // appliquer les variables une fois au mount + quand la page recharge
    useEffect(() => {
        setPrimaryCssVariables(primaryColor)
    }, []) // on ne dépend pas de primaryColor ici pour éviter les boucles

    const setPrimaryColor = (hex: string) => {
        setPrimaryColorState(hex)
        setPrimaryCssVariables(hex)
        localStorage.setItem('primaryColor', hex)
    }

    return (
        <ThemeContext.Provider value={{ primaryColor, setPrimaryColor }}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const ctx = useContext(ThemeContext)
    if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
    return ctx
}
