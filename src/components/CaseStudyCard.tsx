import type { CaseStudy } from '../data/portfolio'

type CaseStudyCardProps = {
    study: CaseStudy
    reversed?: boolean
}

const MapVisual = () => (
    <div className="case-visual case-visual-map" aria-hidden="true">
        <div className="visual-toolbar">
            <span>MAP_ENGINE / 01</span>
            <span>LIVE</span>
        </div>
        <svg viewBox="0 0 640 420">
            <g className="case-map-grid">
                <path d="M0 84H640M0 168H640M0 252H640M0 336H640" />
                <path d="M107 0V420M214 0V420M321 0V420M428 0V420M535 0V420" />
            </g>
            <g className="case-contours">
                <path d="M-16 345c57-111 148-159 253-142s152 90 259 75 120-99 173-139" />
                <path d="M-23 379c67-122 167-173 276-151s153 92 255 81 126-95 165-128" />
                <path d="M53 420c47-105 130-157 223-145s139 76 224 72 112-60 153-103" />
                <path d="M151 420c27-67 84-108 148-101s99 53 163 53 96-36 137-74" />
            </g>
            <path className="case-route-shadow" d="M72 310C177 260 194 132 323 150s139 130 253 69" />
            <path className="case-route" d="M72 310C177 260 194 132 323 150s139 130 253 69" />
            <g className="case-symbols">
                <g transform="translate(72 310)"><circle r="14" /><circle r="4" /></g>
                <g transform="translate(323 150)"><circle r="14" /><circle r="4" /></g>
                <g transform="translate(576 219)"><circle r="14" /><circle r="4" /></g>
            </g>
        </svg>
        <div className="visual-readout">
            <span><i /> LAYERS 12</span>
            <span>X 48.8566</span>
            <span>Y 2.3522</span>
        </div>
    </div>
)

const WebVisual = () => (
    <div className="case-visual case-visual-web" aria-hidden="true">
        <div className="browser-window browser-window-back">
            <div className="browser-bar"><i /><i /><i /></div>
            <div className="browser-layout">
                <span className="browser-nav" />
                <span className="browser-title" />
                <span className="browser-copy" />
                <span className="browser-copy short" />
                <div className="browser-cards"><i /><i /><i /></div>
            </div>
        </div>
        <div className="browser-window browser-window-front">
            <div className="browser-bar"><i /><i /><i /><span>progressive.app</span></div>
            <div className="browser-layout">
                <span className="browser-kicker">BUILD / CREATE / SHIP</span>
                <span className="browser-title" />
                <span className="browser-copy" />
                <span className="browser-button" />
                <div className="browser-orbit"><i /><i /><i /></div>
            </div>
        </div>
        <span className="web-chip web-chip-react">REACT</span>
        <span className="web-chip web-chip-pwa">PWA</span>
    </div>
)

const MobileVisual = () => (
    <div className="case-visual case-visual-mobile" aria-hidden="true">
        <div className="phone phone-back">
            <span className="phone-speaker" />
            <div className="phone-map"><i /><i /><i /></div>
            <span className="phone-line" />
            <span className="phone-line short" />
        </div>
        <div className="phone phone-front">
            <span className="phone-speaker" />
            <span className="phone-label">ÎLE-DE-FRANCE</span>
            <div className="phone-hero-shape"><i /></div>
            <span className="phone-title" />
            <span className="phone-line" />
            <div className="phone-actions"><i /><i /><i /></div>
        </div>
        <div className="mobile-route"><i /><i /><i /></div>
    </div>
)

const StudyVisual = ({ type }: { type: CaseStudy['visual'] }) => {
    if (type === 'web') return <WebVisual />
    if (type === 'mobile') return <MobileVisual />
    return <MapVisual />
}

export const CaseStudyCard = ({ study, reversed = false }: CaseStudyCardProps) => {
    return (
        <article
            id={`case-${study.id}`}
            className={`case-study-card ${reversed ? 'is-reversed' : ''}`}
            data-accent={study.accent}
        >
            <div className="case-card-spotlight" aria-hidden="true" />
            <div className="case-visual-column">
                <div className="case-number" aria-hidden="true">{study.number}</div>
                <StudyVisual type={study.visual} />
            </div>

            <div className="case-content-column">
                <div className="case-meta">
                    <span>{study.company}</span>
                    <span>{study.period}</span>
                </div>
                <h3 tabIndex={-1}>{study.title}</h3>
                <p className="case-summary">{study.summary}</p>

                <ul className="tag-list" aria-label="Technologies utilisées">
                    {study.stack.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>

            </div>

            <dl className="case-details" aria-label={`Détails du projet ${study.title}`}>
                <div className="case-detail">
                    <dt><span aria-hidden="true">01</span>Le défi</dt>
                    <dd>{study.problem}</dd>
                </div>
                <div className="case-detail">
                    <dt><span aria-hidden="true">02</span>Ma contribution</dt>
                    <dd>{study.contribution}</dd>
                </div>
                <div className="case-detail">
                    <dt><span aria-hidden="true">03</span>L’impact</dt>
                    <dd>{study.impact}</dd>
                </div>
            </dl>
        </article>
    )
}
