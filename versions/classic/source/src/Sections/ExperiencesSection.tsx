import React from 'react'

export const ExperiencesSection: React.FC = () => (
    <section>
        <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">Expériences</h2>
        <p className="mt-4 text-sm text-[rgb(var(--color-text))/0.85]">
            Expériences professionnelles en développement fullstack, mobile, cartographique et gestion de projets.
        </p>

        <div className="mt-6 max-h-[60vh] overflow-y-auto invisible-scroll pr-2 sm:max-h-[64vh]">
            <div className="space-y-6">
                <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/images/companies/thales.png" alt="Thales" className="w-8 h-8 object-contain" />
                        <div>
                            <p className="text-sm font-semibold text-[rgb(var(--color-text))]">Thales</p>
                            <p className="text-sm text-[rgb(var(--color-text))/70]">Software Engineer Alternant</p>
                        </div>
                    </div>
                    <p className="text-xs uppercase text-[rgb(var(--color-text))/65]">2023 – 2026 · 3 ans</p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[rgb(var(--color-text))/0.9]">
                    <li>Développement et maintenance d'un SDK cartographique en Typescript</li>
                    <li>Solution utilisée par Thales et plusieurs entreprises partenaires</li>
                    <li>Implémentation conforme aux standards NVGBINDING, MIL-STD2525 et APP-6</li>
                    <li>Conception et automatisation de tests end-to-end pour garantir qualité et interopérabilité</li>
                    <li>Participation à l'amélioration continue du moteur cartographique et du rendu symbolique</li>
                </ul>
            </article>

            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/images/companies/lagence3d.png" alt="L'Agence 3D" className="w-8 h-8 object-contain" />
                        <div>
                            <p className="text-sm font-semibold text-[rgb(var(--color-text))]">L'Agence 3D</p>
                            <p className="text-sm text-[rgb(var(--color-text))/70]">Développeur</p>
                        </div>
                    </div>
                    <p className="text-xs uppercase text-[rgb(var(--color-text))/65]">Février – Juillet 2023 · 6 mois</p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[rgb(var(--color-text))/0.9]">
                    <li>Développement d'une Progressive Web App (PWA) et contributions à plusieurs projets web</li>
                    <li>Conception et suivi d'implémentations fullstack avec React et PHP</li>
                    <li>Collaboration étroite avec les équipes créatives pour assurer cohérence technique et visuelle</li>
                </ul>
            </article>

            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/images/companies/ecp.png" alt="Europ' Computer Performance" className="w-8 h-8 object-contain" />
                        <div>
                            <p className="text-sm font-semibold text-[rgb(var(--color-text))]">Europ' Computer Performance</p>
                            <p className="text-sm text-[rgb(var(--color-text))/70]">Développeur</p>
                        </div>
                    </div>
                    <p className="text-xs uppercase text-[rgb(var(--color-text))/65]">Mai – Août 2021 · 4 mois</p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[rgb(var(--color-text))/0.9]">
                    <li>Maintenance et optimisation du site web pour améliorer performances et expérience utilisateur</li>
                    <li>Diagnostic et correction d'anomalies techniques</li>
                    <li>Développement de nouvelles fonctionnalités pour répondre aux besoins métiers</li>
                </ul>
            </article>

            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/images/companies/idf.png" alt="Région Île-de-France" className="w-8 h-8 object-contain" />
                        <div>
                            <p className="text-sm font-semibold text-[rgb(var(--color-text))]">Région Île-de-France</p>
                            <p className="text-sm text-[rgb(var(--color-text))/70]">Chef de projet & Développeur</p>
                        </div>
                    </div>
                    <p className="text-xs uppercase text-[rgb(var(--color-text))/65]">Juillet – Décembre 2022 · 6 mois</p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[rgb(var(--color-text))/0.9]">
                    <li>Développement d'une application mobile pour la promotion de la région</li>
                    <li>Conception d'interface et développement front-end avec Flutter, HTML et CSS</li>
                </ul>
            </article>

            <article className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/10 p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/images/companies/sleepless.png" alt="Sleepless" className="w-8 h-8 object-contain" />
                        <div>
                            <p className="text-sm font-semibold text-[rgb(var(--color-text))]">Sleepless</p>
                            <p className="text-sm text-[rgb(var(--color-text))/70]">Chef de projet & Développeur</p>
                        </div>
                    </div>
                    <p className="text-xs uppercase text-[rgb(var(--color-text))/65]">Janvier – Juin 2022 · 6 mois</p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[rgb(var(--color-text))/0.9]">
                    <li>Gestion de projet : suivi des objectifs et planning</li>
                    <li>Conception d'interfaces et développement fullstack</li>
                    <li>Travail avec React, Flutter, HTML/CSS, PHP, C#, Java et MySQL</li>
                </ul>
            </article>
        </div>
        </div>
    </section>
)
