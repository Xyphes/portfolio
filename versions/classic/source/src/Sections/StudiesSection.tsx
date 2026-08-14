import React from 'react'

export const StudiesSection: React.FC = () => (
    <section>
        <h2 className="text-xl sm:text-xl md:text-2xl font-semibold text-[rgb(var(--color-text))]">Études</h2>
        <div className="mt-4 sm:mt-6 md:mt-6 space-y-3 sm:space-y-4 md:space-y-6 text-xs sm:text-xs md:text-sm text-[rgb(var(--color-text))/0.9]">
            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-3 sm:p-4 md:p-5">
                <div className="flex items-center gap-2 sm:gap-2 md:gap-3">
                    <img src="/images/schools/epita.png" alt="EPITA" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 object-contain" />
                    <h3 className="text-xs sm:text-sm md:text-sm font-semibold text-[rgb(var(--color-text))]">EPITA - École d'ingénieurs en informatique</h3>
                </div>
                <ul className="mt-2 sm:mt-2 md:mt-3 list-disc space-y-1 sm:space-y-1 md:space-y-2 pl-4 sm:pl-4 md:pl-5">
                    <li>Programmation d'un jeu vidéo en C# (6 mois)</li>
                    <li>Programmation d'un launcher de jeux-vidéos en XAML</li>
                    <li>Programmation d'un logiciel de reconnaissance de caractères (OCR) en C</li>
                    <li>Programmation d'un shell POSIX compliant en C (42SH)</li>
                    <li>Piscine de C, C++, SQL, Java, JS</li>
                </ul>
            </article>

            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-3 sm:p-4 md:p-5">
                <div className="flex items-center gap-2 sm:gap-2 md:gap-3">
                    <img src="/images/schools/heriotwatt.png" alt="Heriott-Watt" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 object-contain" />
                    <h3 className="text-xs sm:text-sm md:text-sm font-semibold text-[rgb(var(--color-text))]">Heriott-Watt - Semestre international</h3>
                </div>
                <ul className="mt-2 sm:mt-2 md:mt-3 list-disc space-y-1 sm:space-y-1 md:space-y-2 pl-4 sm:pl-4 md:pl-5">
                    <li>Ambassadeur de l'école EPITA en Écosse</li>
                    <li>Création d'un site internet dynamique en HTML, CSS et PHP</li>
                    <li>Programmation d'application en Flutter</li>
                </ul>
            </article>

            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-3 sm:p-4 md:p-5">
                <div className="flex items-center gap-2 sm:gap-2 md:gap-3">
                    <img src="/images/schools/fb.png" alt="Lycée des Francs-Bourgeois" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 object-contain" />
                    <h3 className="text-xs sm:text-sm md:text-sm font-semibold text-[rgb(var(--color-text))]">Lycée des Francs-Bourgeois</h3>
                </div>
                <p className="mt-2 sm:mt-2 md:mt-3 text-xs sm:text-xs md:text-sm text-[rgb(var(--color-text))/0.85]">Baccalauréat Scientifique — Mention assez bien</p>
            </article>
        </div>
    </section>
)
