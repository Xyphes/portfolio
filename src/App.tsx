import { useCallback, useEffect, useRef, useState } from 'react'
import { CaseStudyCard } from './components/CaseStudyCard'
import { ContactSection } from './components/ContactSection'
import { EngineeringMap } from './components/EngineeringMap'
import { ExpertiseExplorer } from './components/ExpertiseExplorer'
import { JourneyTimeline } from './components/JourneyTimeline'
import { MotionLayer } from './components/MotionLayer'
import { Navigation, type NavigationItem } from './components/Navigation'
import { RecruiterDialog } from './components/RecruiterDialog'
import { Reveal } from './components/Reveal'
import { caseStudies, type CaseStudy } from './data/portfolio'

const navigationItems: NavigationItem[] = [
    { id: 'realisations', label: 'Réalisations' },
    { id: 'parcours', label: 'Parcours' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'contact', label: 'Contact' },
]

const App = () => {
    const [activeSection, setActiveSection] = useState('top')
    const [recruiterModeOpen, setRecruiterModeOpen] = useState(false)
    const recruiterTriggerRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        const sections = navigationItems
            .map((item) => document.getElementById(item.id))
            .filter((section): section is HTMLElement => Boolean(section))

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

                if (visible?.target.id) setActiveSection(visible.target.id)
            },
            { rootMargin: '-24% 0px -58% 0px', threshold: [0.05, 0.25, 0.6] },
        )

        sections.forEach((section) => observer.observe(section))
        return () => observer.disconnect()
    }, [])

    const openCase = useCallback((caseId: CaseStudy['id']) => {
        const target = document.getElementById(`case-${caseId}`)
        target?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'start',
        })
        window.setTimeout(() => target?.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true }), 450)
    }, [])

    const openRecruiterMode = useCallback((trigger?: HTMLElement) => {
        recruiterTriggerRef.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
        setRecruiterModeOpen(true)
    }, [])

    const closeRecruiterMode = useCallback(() => {
        setRecruiterModeOpen(false)
    }, [])

    return (
        <div id="top" className="portfolio-shell">
            <a className="skip-link" href="#main-content">Aller au contenu principal</a>
            <MotionLayer />
            <div className="ambient-background" aria-hidden="true">
                <span className="ambient-orb ambient-orb-one" />
                <span className="ambient-orb ambient-orb-two" />
                <span className="ambient-noise" />
            </div>

            <Navigation
                items={navigationItems}
                activeSection={activeSection}
                onOpenRecruiterMode={openRecruiterMode}
            />

            <main id="main-content">
                <section className="hero" aria-labelledby="hero-title">
                    <div className="hero-copy">
                        <div className="hero-kicker">
                            <span><i /> Recherche un CDI · Septembre 2026</span>
                            <span>Paris · France</span>
                        </div>

                        <h1 id="hero-title" className="hero-title">
                            <span className="hero-title-line hero-title-line-solid">Je rends les systèmes</span>
                            <span className="hero-title-line hero-title-line-outline">complexes <em>lisibles.</em></span>
                        </h1>

                        <p className="hero-intro">
                            Élève-ingénieur EPITA en dernière année et Software Engineer full-stack,
                            spécialisé en <strong>TypeScript, React et cartographie</strong>. Trois ans chez Thales
                            à construire un SDK fiable et interopérable, après plusieurs expériences web et mobile.
                        </p>

                        <div className="hero-actions">
                            <a className="primary-action" href="#realisations">
                                Explorer mes réalisations <span aria-hidden="true">↓</span>
                            </a>
                            <a className="secondary-action" href="/CV_SOMKHIT_Willy_FR%26ENG.pdf" download="CV_SOMKHIT_Willy_FR&ENG.pdf">
                                Télécharger mon CV <span aria-hidden="true">↗</span>
                            </a>
                        </div>

                        <div className="hero-proof-strip" aria-label="Principales preuves d’expérience">
                            <div>
                                <strong>03</strong>
                                <span className="proof-label-full">années chez<br />Thales</span>
                                <span className="proof-label-mobile">ans chez<br />Thales</span>
                            </div>
                            <div>
                                <strong>03</strong>
                                <span className="proof-label-full">standards<br />cartographiques</span>
                                <span className="proof-label-mobile">standards<br />carto</span>
                            </div>
                            <div>
                                <strong>E2E</strong>
                                <span className="proof-label-full">qualité &<br />interopérabilité</span>
                                <span className="proof-label-mobile">qualité &<br />E2E</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-map-column">
                        <EngineeringMap onExplore={openCase} />
                        <p className="map-instruction"><span aria-hidden="true">↖</span> Explorez les points de la carte</p>
                    </div>
                </section>

                <div className="kinetic-strip" aria-hidden="true">
                    <div className="kinetic-strip-track">
                        <span>TYPE SCRIPT</span><i />
                        <span>REACT</span><i />
                        <span>CARTOGRAPHIE</span><i />
                        <span>QUALITÉ E2E</span><i />
                        <span>INTEROPÉRABILITÉ</span><i />
                        <span>TYPE SCRIPT</span><i />
                        <span>REACT</span><i />
                        <span>CARTOGRAPHIE</span><i />
                        <span>QUALITÉ E2E</span><i />
                        <span>INTEROPÉRABILITÉ</span><i />
                    </div>
                </div>

                <section id="realisations" className="section section-cases" aria-labelledby="cases-title">
                    <div className="section-heading cases-heading">
                        <div>
                            <span className="section-index">01 / RÉALISATIONS</span>
                            <h2 id="cases-title" tabIndex={-1}>Des missions racontées par leurs décisions.</h2>
                        </div>
                        <p>
                            Cinq expériences professionnelles, dont trois études de cas détaillées : comprendre
                            le problème, concevoir avec méthode et livrer une expérience solide.
                        </p>
                    </div>

                    <div className="case-studies-list">
                        {caseStudies.map((study, index) => (
                            <Reveal key={study.id} delay={index * 80}>
                                <CaseStudyCard study={study} reversed={index % 2 === 1} />
                            </Reveal>
                        ))}
                    </div>
                </section>

                <JourneyTimeline />
                <ExpertiseExplorer onOpenCase={openCase} />
                <ContactSection />
            </main>

            <footer className="site-footer">
                <span>© 2026 · Willy Somkhit</span>
                <nav className="portfolio-versions" aria-label="Versions du portfolio">
                    <span>Versions</span>
                    <strong aria-current="page">Actuelle</strong>
                    <a href="./versions/classic/">Classique <span aria-hidden="true">↗</span></a>
                </nav>
                <a href="#top">Retour en haut <span aria-hidden="true">↑</span></a>
                <span>Conçu avec React & curiosité</span>
            </footer>

            <RecruiterDialog
                open={recruiterModeOpen}
                onClose={closeRecruiterMode}
                triggerRef={recruiterTriggerRef}
            />

        </div>
    )
}

export default App
