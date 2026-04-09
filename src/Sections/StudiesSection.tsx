import React from 'react'

export const StudiesSection: React.FC = () => (
    <section>
        <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">Études</h2>
        <div className="mt-6 space-y-6 text-sm text-[rgb(var(--color-text))/0.9]">
            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-5">
                <div className="flex items-center gap-3">
                    <img src="/images/schools/epita.png" alt="EPITA" className="w-8 h-8 object-contain" />
                    <h3 className="text-sm font-semibold text-[rgb(var(--color-text))]">EPITA - École d'ingénieurs en informatique</h3>
                </div>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>Programmation d'un jeu vidéo en C# (6 mois)</li>
                    <li>Programmation d'un launcher de jeux-vidéos en XAML</li>
                    <li>Programmation d'un logiciel de reconnaissance de caractères (OCR) en C</li>
                    <li>Programmation d'un shell POSIX compliant en C (42SH)</li>
                    <li>Piscine de C, C++, SQL, Java, JS</li>
                </ul>
            </article>

            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-5">
                <div className="flex items-center gap-3">
                    <img src="/images/schools/heriotwatt.png" alt="Heriott-Watt" className="w-8 h-8 object-contain" />
                    <h3 className="text-sm font-semibold text-[rgb(var(--color-text))]">Heriott-Watt - Semestre international</h3>
                </div>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>Ambassadeur de l'école EPITA en Écosse</li>
                    <li>Création d'un site internet dynamique en HTML, CSS et PHP</li>
                    <li>Programmation d'application en Flutter</li>
                </ul>
            </article>

            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-5">
                <div className="flex items-center gap-3">
                    <img src="/images/schools/fb.png" alt="Lycée des Francs-Bourgeois" className="w-8 h-8 object-contain" />
                    <h3 className="text-sm font-semibold text-[rgb(var(--color-text))]">Lycée des Francs-Bourgeois</h3>
                </div>
                <p className="mt-3 text-[rgb(var(--color-text))/0.85]">Baccalauréat Scientifique — Mention assez bien</p>
            </article>
        </div>
    </section>
)
