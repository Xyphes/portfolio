import { useState } from 'react'
import { expertiseDomains, type CaseStudy } from '../data/portfolio'
import { Reveal } from './Reveal'

type ExpertiseExplorerProps = {
    onOpenCase: (caseId: CaseStudy['id']) => void
}

export const ExpertiseExplorer = ({ onOpenCase }: ExpertiseExplorerProps) => {
    const [selectedId, setSelectedId] = useState(expertiseDomains[0].id)
    const selected = expertiseDomains.find((domain) => domain.id === selectedId) ?? expertiseDomains[0]

    const selectAdjacentTab = (currentIndex: number, offset: number) => {
        const nextIndex = (currentIndex + offset + expertiseDomains.length) % expertiseDomains.length
        const nextDomain = expertiseDomains[nextIndex]
        setSelectedId(nextDomain.id)
        window.setTimeout(() => document.getElementById(`expertise-tab-${nextDomain.id}`)?.focus(), 0)
    }

    return (
        <section id="expertise" className="section section-expertise" aria-labelledby="expertise-title">
            <div className="section-heading expertise-heading">
                <div>
                    <span className="section-index">03 / EXPERTISE</span>
                    <h2 id="expertise-title" tabIndex={-1}>Des compétences reliées à des preuves.</h2>
                </div>
                <p>
                    Sélectionnez un domaine : le portfolio montre la réalisation qui le démontre,
                    pas seulement une liste de mots-clés.
                </p>
            </div>

            <Reveal>
                <div className="expertise-explorer">
                    <div className="expertise-tabs" role="tablist" aria-label="Domaines d’expertise">
                        {expertiseDomains.map((domain, index) => (
                            <button
                                key={domain.id}
                                id={`expertise-tab-${domain.id}`}
                                type="button"
                                role="tab"
                                aria-selected={domain.id === selected.id}
                                aria-controls="expertise-panel"
                                tabIndex={domain.id === selected.id ? 0 : -1}
                                onClick={() => setSelectedId(domain.id)}
                                onKeyDown={(event) => {
                                    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                                        event.preventDefault()
                                        selectAdjacentTab(index, event.key === 'ArrowDown' && window.matchMedia('(max-width: 1023px)').matches ? 2 : 1)
                                    }
                                    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                                        event.preventDefault()
                                        selectAdjacentTab(index, event.key === 'ArrowUp' && window.matchMedia('(max-width: 1023px)').matches ? -2 : -1)
                                    }
                                    if (event.key === 'Home') {
                                        event.preventDefault()
                                        setSelectedId(expertiseDomains[0].id)
                                        window.setTimeout(() => document.getElementById(`expertise-tab-${expertiseDomains[0].id}`)?.focus(), 0)
                                    }
                                    if (event.key === 'End') {
                                        event.preventDefault()
                                        const lastDomain = expertiseDomains[expertiseDomains.length - 1]
                                        setSelectedId(lastDomain.id)
                                        window.setTimeout(() => document.getElementById(`expertise-tab-${lastDomain.id}`)?.focus(), 0)
                                    }
                                }}
                            >
                                <span>{domain.index}</span>
                                <strong>{domain.shortLabel}</strong>
                                <i aria-hidden="true">↗</i>
                            </button>
                        ))}
                    </div>

                    <div
                        id="expertise-panel"
                        className="expertise-panel"
                        role="tabpanel"
                        aria-labelledby={`expertise-tab-${selected.id}`}
                        key={selected.id}
                    >
                        <div className="expertise-panel-copy">
                            <span className="expertise-number">{selected.index}</span>
                            <h3>{selected.label}</h3>
                            <p>{selected.summary}</p>
                            <ul className="tag-list" aria-label="Compétences associées">
                                {selected.skills.map((skill) => <li key={skill}>{skill}</li>)}
                            </ul>
                        </div>

                        <div className="expertise-proof">
                            <span className="proof-kicker"><i /> PREUVE ASSOCIÉE</span>
                            <p>{selected.evidence}</p>
                            <button type="button" onClick={() => onOpenCase(selected.caseId)}>
                                Voir l’étude de cas <span aria-hidden="true">↗</span>
                            </button>
                            <div className="proof-radar" aria-hidden="true">
                                <i /><i /><i /><span />
                            </div>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    )
}
