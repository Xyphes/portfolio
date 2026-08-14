import React from 'react'
import { SiC, SiDotnet, SiJavascript, SiHtml5, SiPython, SiPhp, SiMysql, SiGnubash, SiKotlin, SiDart, SiReact, SiFlutter, SiUnity, SiGit, SiJira, SiAndroidstudio } from 'react-icons/si'

const tagClass = 'inline-flex items-center gap-1 sm:gap-2 rounded-full bg-[rgb(var(--color-primary-soft))]/70 px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-2 text-xs sm:text-xs md:text-sm font-medium text-[rgb(var(--color-text))]'

export const SkillsSection: React.FC = () => (
    <section>
        <h2 className="text-xl sm:text-xl md:text-2xl font-semibold text-[rgb(var(--color-text))]">Compétences</h2>
        <div className="mt-4 sm:mt-6 md:mt-8">
                <h3 className="text-sm sm:text-sm md:text-base font-semibold text-[rgb(var(--color-text))]">Langues</h3>
                <div className="mt-2 sm:mt-3 md:mt-4 flex flex-wrap gap-1 sm:gap-2 md:gap-3">
                    <span className={tagClass}>Français — Natif</span>
                    <span className={tagClass}>Anglais — Courant</span>
                    <span className={tagClass}>Mandarin — Courant</span>
                    <span className={tagClass}>Espagnol — Néophyte</span>
                </div>
            </div>
            <div className="mt-4 sm:mt-6 md:mt-8">
                <h3 className="text-sm sm:text-sm md:text-base font-semibold text-[rgb(var(--color-text))]">Soft skills</h3>
                <div className="mt-2 sm:mt-3 md:mt-4 flex flex-wrap gap-1 sm:gap-2 md:gap-3">
                    <span className={tagClass}>Travail d'équipe</span>
                    <span className={tagClass}>Polyvalence</span>
                    <span className={tagClass}>Communication</span>
                    <span className={tagClass}>Approche ingénieur / Esprit d’analyse</span>
                    <span className={tagClass}>Résolution de problèmes</span>
                    <span className={tagClass}>Méthode agile</span>
                    <span className={tagClass}>Créativité</span>
                </div>
            </div>
        <div className="mt-4 sm:mt-6 md:mt-8">
            <h3 className="text-sm sm:text-sm md:text-base font-semibold text-[rgb(var(--color-text))]">Langages de programmation</h3>
            <div className="mt-2 sm:mt-3 md:mt-4 flex flex-wrap gap-1 sm:gap-2 md:gap-3">
                <span className={tagClass}><SiC className="w-3 h-3 md:w-4 md:h-4" />C/C++</span>
                <span className={tagClass}><SiDotnet className="w-3 h-3 md:w-4 md:h-4" />C#</span>
                <span className={tagClass}>Java</span>
                <span className={tagClass}><SiJavascript className="w-3 h-3 md:w-4 md:h-4" />JS/TS</span>
                <span className={tagClass}><SiHtml5 className="w-3 h-3 md:w-4 md:h-4" />HTML</span>
                <span className={tagClass}>CSS</span>
                <span className={tagClass}><SiPython className="w-3 h-3 md:w-4 md:h-4" />Python</span>
                <span className={tagClass}><SiPhp className="w-3 h-3 md:w-4 md:h-4" />PHP</span>
                <span className={tagClass}><SiMysql className="w-3 h-3 md:w-4 md:h-4" />SQL</span>
                <span className={tagClass}><SiGnubash className="w-3 h-3 md:w-4 md:h-4" />Bash</span>
                <span className={tagClass}><SiKotlin className="w-3 h-3 md:w-4 md:h-4" />Kotlin</span>
                <span className={tagClass}><SiDart className="w-3 h-3 md:w-4 md:h-4" />Dart</span>
            </div>
        </div>

        <div className="mt-4 sm:mt-6 md:mt-8">
            <h3 className="text-sm sm:text-sm md:text-base font-semibold text-[rgb(var(--color-text))]">Frameworks & outils</h3>
            <div className="mt-2 sm:mt-3 md:mt-4 flex flex-wrap gap-1 sm:gap-2 md:gap-3">
                <span className={tagClass}>Suite Office 365</span>
                <span className={tagClass}><SiReact className="w-3 h-3 md:w-4 md:h-4" />React/Vite</span>
                <span className={tagClass}><SiUnity className="w-3 h-3 md:w-4 md:h-4" />Unity</span>
                <span className={tagClass}><SiFlutter className="w-3 h-3 md:w-4 md:h-4" />Flutter</span>
                <span className={tagClass}><SiGit className="w-3 h-3 md:w-4 md:h-4" />Git/Github</span>
                <span className={tagClass}>XAML</span>
                <span className={tagClass}><SiMysql className="w-3 h-3 md:w-4 md:h-4" />MySQL</span>
                <span className={tagClass}>Spring Boot</span>
                <span className={tagClass}>Tailwind</span>
                <span className={tagClass}><SiAndroidstudio className="w-3 h-3 md:w-4 md:h-4" />Android Studio</span>
                <span className={tagClass}><SiJira className="w-3 h-3 md:w-4 md:h-4" />Jira</span>
                <span className={tagClass}>Catia</span>
            </div>
        </div>
    </section>
)
