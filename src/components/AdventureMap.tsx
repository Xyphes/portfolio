import type { CSSProperties } from 'react'
import {
    Buildings,
    EnvelopeSimple,
    GraduationCap,
    HouseLine,
    ShieldCheck,
    Toolbox,
} from '@phosphor-icons/react'
import type { ExperienceId, Locale, MapTarget } from '../data/portfolio'
import { experiences, t } from '../data/portfolio'

type Props = {
    locale: Locale
    targets: MapTarget[]
    avatar: { x: number; y: number }
    visited: ExperienceId[]
    onTravel: (target: MapTarget) => void
}

const targetIcon = (target: MapTarget) => {
    if (target.id === 'ekino') return <ShieldCheck aria-hidden="true" weight="duotone" />
    if (target.kind === 'home') return <HouseLine aria-hidden="true" weight="duotone" />
    if (target.kind === 'academy') return <GraduationCap aria-hidden="true" weight="duotone" />
    if (target.kind === 'workshop') return <Toolbox aria-hidden="true" weight="duotone" />
    if (target.kind === 'contact') return <EnvelopeSimple aria-hidden="true" weight="duotone" />
    return <Buildings aria-hidden="true" weight="duotone" />
}

export function AdventureMap({ locale, targets, avatar, visited, onTravel }: Props) {
    const worldStyle = {
        '--camera-x': `${50 - avatar.x}%`,
        '--camera-y': `${50 - avatar.y}%`,
    } as CSSProperties

    return (
        <div className="map-viewport" aria-label={locale === 'fr' ? 'Carte interactive du portfolio' : 'Interactive portfolio map'}>
            <div className="map-world" style={worldStyle}>
                <img className="map-art" src="/images/game/world-map.webp" alt="" width="1536" height="1024" draggable="false" />

                {targets.map((target) => {
                    const experience = experiences.find((item) => item.id === target.id)
                    const isVisited = target.kind === 'mission' && visited.includes(target.id as ExperienceId)
                    return (
                        <button
                            className={`landmark landmark-${target.kind}${isVisited ? ' is-visited' : ''}`}
                            key={target.id}
                            type="button"
                            style={{ left: `${target.x}%`, top: `${target.y}%` }}
                            onClick={() => onTravel(target)}
                            aria-label={`${t(target.label, locale)}${isVisited ? (locale === 'fr' ? ', découverte' : ', discovered') : ''}`}
                        >
                            <span className="landmark-marker">
                                {experience?.logo ? <img src={experience.logo} alt="" /> : targetIcon(target)}
                            </span>
                            <span className="landmark-label">{t(target.label, locale)}</span>
                            {isVisited && <span className="visited-mark" aria-hidden="true">✓</span>}
                        </button>
                    )
                })}

                <div className="avatar" style={{ left: `${avatar.x}%`, top: `${avatar.y}%` }} aria-hidden="true">
                    <img src="/images/game/willy-adventurer.webp" alt="" />
                    <span className="avatar-shadow" />
                </div>
            </div>
        </div>
    )
}
