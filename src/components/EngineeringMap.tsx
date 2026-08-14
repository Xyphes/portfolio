import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import type { CaseStudy } from '../data/portfolio'

type MapNode = {
    id: CaseStudy['id']
    index: string
    label: string
    shortLabel: string
    detail: string
    position: { left: string; top: string }
}

const mapNodes: MapNode[] = [
    {
        id: 'thales',
        index: '01',
        label: 'Cartographie',
        shortLabel: 'Carto',
        detail: 'SDK · TypeScript · E2E',
        position: { left: '12%', top: '23%' },
    },
    {
        id: 'agence3d',
        index: '02',
        label: 'Web',
        shortLabel: 'Web',
        detail: 'React · PHP · PWA',
        position: { left: '68%', top: '17%' },
    },
    {
        id: 'idf',
        index: '03',
        label: 'Mobile',
        shortLabel: 'Mobile',
        detail: 'Flutter · Produit · UI',
        position: { left: '70%', top: '70%' },
    },
]

type EngineeringMapProps = {
    onExplore: (caseId: CaseStudy['id']) => void
}

export const EngineeringMap = ({ onExplore }: EngineeringMapProps) => {
    const [activeNode, setActiveNode] = useState<CaseStudy['id']>('thales')
    const mapRef = useRef<HTMLDivElement>(null)
    const animationFrameRef = useRef<number | null>(null)
    const reducedMotionRef = useRef<MediaQueryList | null>(null)

    const updateParallax = (event: PointerEvent<HTMLDivElement>) => {
        reducedMotionRef.current ??= window.matchMedia('(prefers-reduced-motion: reduce)')
        if (event.pointerType !== 'mouse' || reducedMotionRef.current.matches) return
        if (document.documentElement.classList.contains('is-scrolling')) return
        const map = mapRef.current
        if (!map || animationFrameRef.current !== null) return

        const { clientX, clientY } = event
        animationFrameRef.current = window.requestAnimationFrame(() => {
            animationFrameRef.current = null
            const bounds = map.getBoundingClientRect()
            const x = ((clientX - bounds.left) / bounds.width - 0.5) * 2
            const y = ((clientY - bounds.top) / bounds.height - 0.5) * 2
            map.style.setProperty('--map-soft-x', `${(x * -7).toFixed(2)}px`)
            map.style.setProperty('--map-soft-y', `${(y * -7).toFixed(2)}px`)
            map.style.setProperty('--map-mid-x', `${(x * 5).toFixed(2)}px`)
            map.style.setProperty('--map-mid-y', `${(y * 5).toFixed(2)}px`)
            map.style.setProperty('--map-deep-x', `${(x * 13).toFixed(2)}px`)
            map.style.setProperty('--map-deep-y', `${(y * 13).toFixed(2)}px`)
            map.style.setProperty('--map-rotate-x', `${(y * -0.7).toFixed(2)}deg`)
            map.style.setProperty('--map-rotate-y', `${(x * 0.9).toFixed(2)}deg`)
        })
    }

    const resetParallax = () => {
        const map = mapRef.current
        if (!map) return
        if (animationFrameRef.current !== null) {
            window.cancelAnimationFrame(animationFrameRef.current)
            animationFrameRef.current = null
        }
        for (const property of ['--map-soft-x', '--map-soft-y', '--map-mid-x', '--map-mid-y', '--map-deep-x', '--map-deep-y']) {
            map.style.setProperty(property, '0px')
        }
        map.style.setProperty('--map-rotate-x', '0deg')
        map.style.setProperty('--map-rotate-y', '0deg')
    }

    return (
        <div
            ref={mapRef}
            className="engineering-map"
            role="group"
            aria-label="Carte interactive des domaines de Willy Somkhit"
            onPointerMove={updateParallax}
            onPointerLeave={resetParallax}
            style={{
                '--map-soft-x': '0px',
                '--map-soft-y': '0px',
                '--map-mid-x': '0px',
                '--map-mid-y': '0px',
                '--map-deep-x': '0px',
                '--map-deep-y': '0px',
                '--map-rotate-x': '0deg',
                '--map-rotate-y': '0deg',
            } as CSSProperties}
        >
            <div className="map-coordinates map-coordinates-top" aria-hidden="true">
                48.8566° N · 2.3522° E
            </div>
            <div className="map-coordinates map-coordinates-bottom" aria-hidden="true">
                SYSTEM / PORTFOLIO_26
            </div>

            <svg className="topography" viewBox="0 0 720 680" aria-hidden="true">
                <defs>
                    <linearGradient id="route-gradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="var(--cyan)" />
                        <stop offset="0.55" stopColor="var(--cyan)" />
                        <stop offset="1" stopColor="var(--coral)" />
                    </linearGradient>
                    <radialGradient id="map-glow">
                        <stop offset="0" stopColor="var(--cyan)" stopOpacity="0.2" />
                        <stop offset="1" stopColor="var(--cyan)" stopOpacity="0" />
                    </radialGradient>
                </defs>

                <circle cx="350" cy="330" r="260" fill="url(#map-glow)" />
                <g className="contour-lines">
                    <path d="M85 174C152 81 278 57 386 82s219 99 235 207-67 229-183 274-269 10-333-99S18 267 85 174Z" />
                    <path d="M121 192c58-76 163-99 257-77s185 82 202 172-49 190-147 231-229 16-292-70-78-180-20-256Z" />
                    <path d="M159 213c47-61 132-82 210-64s151 67 165 141-38 153-119 188-187 18-240-51-63-153-16-214Z" />
                    <path d="M202 240c35-45 97-60 154-47s111 50 122 104-28 114-87 139-138 12-176-40-48-111-13-156Z" />
                    <path d="M248 275c22-28 62-39 99-30s70 31 77 66-17 72-55 88-87 7-112-26-31-70-9-98Z" />
                    <path d="M504 68c31 15 56 43 64 76s-4 72-31 92-68 19-96 0-38-57-25-89 57-94 88-79Z" />
                    <path d="M63 480c34-31 83-44 128-31s82 52 85 98-31 90-76 104-96-5-122-43-49-97-15-128Z" />
                </g>

                <g className="map-grid-lines">
                    <path d="M0 170H720M0 340H720M0 510H720" />
                    <path d="M180 0V680M360 0V680M540 0V680" />
                </g>

                <path
                    className="career-route route-shadow"
                    d="M116 185C240 92 383 119 507 180S646 377 510 500"
                />
                <path
                    className="career-route"
                    d="M116 185C240 92 383 119 507 180S646 377 510 500"
                />
            </svg>
            <div className="map-sweep" aria-hidden="true" />

            <div className="portrait-orbit" aria-hidden="true">
                <span />
                <span />
                <span />
            </div>
            <div className="portrait-frame">
                <img src="/images/me.jpg" alt="Portrait de Willy Somkhit" />
                <div className="portrait-scan" aria-hidden="true" />
                <span className="portrait-status">
                    <i aria-hidden="true" /> En exploration
                </span>
            </div>

            {mapNodes.map((node) => (
                <button
                    key={node.id}
                    type="button"
                    className={`map-node ${activeNode === node.id ? 'is-active' : ''}`}
                    style={node.position}
                    onPointerEnter={() => setActiveNode(node.id)}
                    onFocus={() => setActiveNode(node.id)}
                    onClick={() => onExplore(node.id)}
                    aria-pressed={activeNode === node.id}
                    aria-label={`${node.label} : ${node.detail}. Voir l’étude de cas.`}
                >
                    <span className="map-node-dot" aria-hidden="true">
                        <i />
                    </span>
                    <span className="map-node-copy">
                        <small>{node.index}</small>
                        <strong>
                            <span className="map-node-label-full">{node.label}</span>
                            <span className="map-node-label-short">{node.shortLabel}</span>
                        </strong>
                        <span className="map-node-detail">{node.detail}</span>
                    </span>
                </button>
            ))}

            <div className="map-legend" aria-hidden="true">
                <span><i className="legend-line" /> Parcours</span>
                <span><i className="legend-point" /> Réalisation</span>
            </div>
        </div>
    )
}
