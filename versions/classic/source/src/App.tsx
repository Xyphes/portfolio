import React, { useState } from 'react'
import { ThemeControls } from './components/ThemeControls'
import { LeftSidebar } from './components/LeftSidebar'
import { RightPanel } from './components/RightPanel'
import { SilkBackground } from './components/SilkBackground'

export type Section = 'about' | 'skills' | 'studies' | 'experiences' | 'contact'

const sections: { id: Section; label: string }[] = [
    { id: 'about', label: 'À propos' },
    { id: 'skills', label: 'Compétences' },
    { id: 'studies', label: 'Études' },
    { id: 'experiences', label: 'Expériences' },
    { id: 'contact', label: 'Contact' },
]

const App: React.FC = () => {
    const [activeSection, setActiveSection] = useState<Section>('about')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const handleChangeSection = (s: Section) => {
        setActiveSection(s)
        setMobileMenuOpen(false)
    }

    return (
        <div className="relative min-h-screen">
            {/* animated silk background */}
            <SilkBackground />

            <div className="min-h-screen bg-[rgb(var(--color-primary-soft))]/60 text-[rgb(var(--color-text))] flex items-center justify-center px-2 py-2 relative z-10">
                <div className="w-full h-[calc(100vh-24px)] max-w-7xl rounded-3xl border border-[rgb(var(--color-secondary))]/40 bg-[rgb(var(--color-bg))]/95 shadow-[0_18px_50px_rgba(15,23,42,0.35)] overflow-hidden relative">
                    <div className="flex h-full">
                        {/* sidebar desktop */}
                        <div className="hidden lg:block w-72 border-r border-[rgb(var(--color-secondary))]/40 bg-[rgb(var(--color-primary-soft))]/25">
                            <LeftSidebar
                                sections={sections}
                                activeSection={activeSection}
                                onChangeSection={handleChangeSection}
                            />
                        </div>

                        {/* content + topbar mobile */}
                        <div className="flex-1 flex flex-col">
                            <div className="flex items-center justify-between border-b border-[rgb(var(--color-secondary))]/30 px-4 py-3 lg:hidden bg-[rgb(var(--color-bg))]/90">
                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen(true)}
                                    className="rounded-full bg-[rgb(var(--color-primary))] px-3 py-1 text-xs font-semibold text-[rgb(var(--color-text-on-primary))] shadow"
                                >
                                    Menu
                                </button>
                                <div className="text-right">
                                    <h1 className="text-base font-semibold">Somkhit-Willy</h1>
                                    <p className="text-[11px] text-[rgb(var(--color-text))/0.7]">
                                        Développeur web &amp; jeux
                                    </p>
                                </div>
                                <ThemeControls />
                            </div>

                            <div className="flex-1 p-4 sm:p-6 lg:p-8 bg-[rgb(var(--color-primary-soft))]/10">
                                <RightPanel activeSection={activeSection} />
                            </div>
                        </div>
                    </div>

                    {mobileMenuOpen && (
                        <div className="lg:hidden fixed inset-0 z-40">
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(false)}
                                className="absolute inset-0 bg-black/40"
                            />
                            <div className="absolute inset-y-0 left-0 w-72 bg-[rgb(var(--color-bg))] shadow-xl animate-[slideInLeft_220ms_ease-out]">
                                <LeftSidebar
                                    sections={sections}
                                    activeSection={activeSection}
                                    onChangeSection={handleChangeSection}
                                />
                            </div>

                            <style>
                                {`
                  @keyframes slideInLeft {
                    from { transform: translateX(-100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                  }
                `}
                            </style>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default App
