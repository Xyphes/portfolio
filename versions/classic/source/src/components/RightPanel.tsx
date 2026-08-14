import React from 'react'
import type { Section } from '../App'
import { AboutSection } from '../Sections/AboutSection'
import { SkillsSection } from '../Sections/SkillsSection'
import { StudiesSection } from '../Sections/StudiesSection'
import { ExperiencesSection } from '../Sections/ExperiencesSection'
import { ContactSection } from '../Sections/ContactSection'

type Props = {
    activeSection: Section
}

export const RightPanel: React.FC<Props> = ({ activeSection }) => {
    const renderSection = () => {
        switch (activeSection) {
            case 'skills':
                return <SkillsSection />
            case 'studies':
                return <StudiesSection />
            case 'experiences':
                return <ExperiencesSection />
            case 'contact':
                return <ContactSection />
            case 'about':
            default:
                return <AboutSection />
        }
    }

    return (
        <div className="relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-[rgb(var(--color-bg))]/90 shadow-sm dark:bg-slate-900/60 dark:border-slate-800">
            <div
                key={activeSection}
                className="animate-[slideIn_250ms_ease-out] h-full p-5 sm:p-7"
            >
                {renderSection()}
            </div>

            <style>
                {`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateX(12px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
            </style>
        </div>
    )
}
