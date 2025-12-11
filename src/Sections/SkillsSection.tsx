import React from 'react'

export const SkillsSection: React.FC = () => (
    <section>
        <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">Compétences</h2>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
      <span className="rounded-full bg-[rgb(var(--color-primary-soft))] px-3 py-1">
        React / TypeScript
      </span>
            <span className="rounded-full bg-[rgb(var(--color-primary-soft))] px-3 py-1">
        Tailwind CSS
      </span>
            <span className="rounded-full bg-[rgb(var(--color-primary-soft))] px-3 py-1">
        Jeux vidéo
      </span>
        </div>
    </section>
)
