import React from 'react'
import type { Section } from '../App'
import { ThemeControls } from './ThemeControls'

type Props = {
    sections: { id: Section; label: string }[]
    activeSection: Section
    onChangeSection: (id: Section) => void
}

export const LeftSidebar: React.FC<Props> = ({ sections, activeSection, onChangeSection }) => {
    return (
        <aside className="flex h-full flex-col justify-between px-6 py-6">
            <div>

                {/* bloc nom + photo */}
                <div className="flex items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[rgb(var(--color-text))]">
                            Willy <br />
                            Somkhit
                        </h2>
                        <h1 className="mt-2 text-sm text-[rgb(var(--color-text))/0.7]">
                            Software Engineer
                        </h1>
                    </div>
                    <img
                        src="/images/me.jpg"
                        alt="Photo de Willy Somkhit"
                        className="h-40 w-40 rounded-full object-cover border border-[rgb(var(--color-secondary))]/40 shadow-sm"
                    />
                </div>

                <nav className="mt-8 space-y-1 text-sm">
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            type="button"
                            onClick={() => onChangeSection(section.id)}
                            className={`flex w-full items-center rounded-full px-3 py-1.5 text-left transition ${
                                activeSection === section.id
                                    ? 'bg-[rgb(var(--color-primary))] text-[rgb(var(--color-text-on-primary))] shadow-sm'
                                    : 'text-[rgb(var(--color-text))/0.7] hover:bg-[rgb(var(--color-secondary))]/25'
                            }`}
                        >
                            {section.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* langue + color picker côte à côte */}
            <div className="mt-6 flex items-center justify-between text-[11px] text-[rgb(var(--color-text))/0.6]">
                <p>FR / EN</p>
                <ThemeControls />
            </div>
        </aside>
    )
}
