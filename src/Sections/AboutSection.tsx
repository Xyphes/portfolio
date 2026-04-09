import React from 'react'

export const AboutSection: React.FC = () => (
    <section>
        <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">À propos</h2>
        <p className="mt-4 text-sm leading-relaxed text-[rgb(var(--color-text))/0.85]">
            Étudiant en ingénierie informatique et alternant développeur, j'apporte une expérience solide en développement web, mobile et cartographique.
            J'ai travaillé sur des SDK, des applications multiplateformes et des projets fullstack, avec un intérêt particulier pour la qualité, la fiabilité et l'expérience utilisateur.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
            <a
                href="/CV_SOMKHIT_Willy_FR%26ENG.pdf"
                download="CV_SOMKHIT_Willy_FR&ENG.pdf"
                className="inline-flex items-center justify-center rounded-full bg-[rgb(var(--color-primary))] px-5 py-2 text-sm font-semibold text-white shadow hover:brightness-110"
            >
                Mon CV
            </a>
            <a
                href="/Lettre-de-recommandation-Willy-Somkhit.pdf"
                download="Lettre-de-recommandation-Willy-Somkhit.pdf"
                className="inline-flex items-center justify-center rounded-full bg-[rgb(var(--color-primary-soft))] px-5 py-2 text-sm font-semibold text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-primary-soft))]/80"
            >
                Lettre de recommandation
            </a>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/15 p-4">
                <h3 className="text-sm font-semibold text-[rgb(var(--color-text))]">Points forts</h3>
                <ul className="mt-3 space-y-2 text-sm text-[rgb(var(--color-text))/0.9]">
                    <li>Alternance chez Thales sur un SDK cartographique en Typescript</li>
                    <li>Expérience fullstack avec React, PHP, Flutter et C#</li>
                    <li>Tests end-to-end, conformité aux standards et amélioration continue</li>
                </ul>
            </div>
            <div className="rounded-3xl border border-[rgb(var(--color-secondary))]/20 bg-[rgb(var(--color-primary-soft))]/15 p-4">
                <h3 className="text-sm font-semibold text-[rgb(var(--color-text))]">Valeur ajoutée</h3>
                <ul className="mt-3 space-y-2 text-sm text-[rgb(var(--color-text))/0.9]">
                    <li>Conception technique et gestion de projet</li>
                    <li>Collaboration avec équipes créatives et métiers</li>
                    <li>Déploiement et optimisation de produits numériques</li>
                </ul>
            </div>
        </div>
    </section>
)
