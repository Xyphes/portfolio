import React from 'react'

export const AboutSection: React.FC = () => (
    <section>
        <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">À propos</h2>
        <p className="mt-4 text-sm leading-relaxed text-[rgb(var(--color-text))/0.85]">
            Currently a 2nd year computer science student, looking for an apprenticeship and
            passionate about web development and video games.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
            <button
                type="button"
                className="rounded-full bg-[rgb(var(--color-primary))] px-5 py-2 text-sm font-semibold text-white shadow hover:brightness-110"
            >
                Mon CV
            </button>
            <button
                type="button"
                className="rounded-full bg-[rgb(var(--color-primary-soft))] px-5 py-2 text-sm font-semibold text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-primary-soft))]/80"
            >
                Lettre de recommandation
            </button>
        </div>
    </section>
)
