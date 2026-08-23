import { useEffect, useRef, useState } from 'react'
import {
    Compass,
    EnvelopeSimple,
    GraduationCap,
    HouseLine,
    ListChecks,
    SpeakerHigh,
    SpeakerSlash,
    Toolbox,
} from '@phosphor-icons/react'
import { AdventureMap } from './components/AdventureMap'
import { ContentPanel } from './components/ContentPanel'
import {
    copy,
    experiences,
    mapTargets,
    t,
    type ExperienceId,
    type Locale,
    type MapTarget,
    type SectionId,
} from './data/portfolio'

type PanelId = SectionId | ExperienceId

const navIcons = {
    about: HouseLine,
    experiences: ListChecks,
    skills: Toolbox,
    studies: GraduationCap,
    contact: EnvelopeSimple,
} as const

const getStoredLocale = (): Locale => localStorage.getItem('portfolio-locale') === 'en' ? 'en' : 'fr'

const getStoredVisited = (): ExperienceId[] => {
    try {
        const stored = JSON.parse(localStorage.getItem('portfolio-visited') ?? '[]') as string[]
        return experiences.map((item) => item.id).filter((id) => stored.includes(id))
    } catch {
        return []
    }
}

function App() {
    const [locale, setLocale] = useState<Locale>(getStoredLocale)
    const [visited, setVisited] = useState<ExperienceId[]>(getStoredVisited)
    const [panel, setPanel] = useState<PanelId | null>(null)
    const [avatar, setAvatar] = useState({ x: 50, y: 49 })
    const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem('portfolio-sound') === 'on')
    const audioContext = useRef<AudioContext | null>(null)
    const ambientNodes = useRef<Array<OscillatorNode | GainNode>>([])
    const travelTimer = useRef<number | null>(null)

    useEffect(() => {
        localStorage.setItem('portfolio-locale', locale)
        document.documentElement.lang = locale
    }, [locale])

    useEffect(() => {
        localStorage.setItem('portfolio-visited', JSON.stringify(visited))
    }, [visited])

    useEffect(() => () => {
        if (travelTimer.current) window.clearTimeout(travelTimer.current)
        ambientNodes.current.forEach((node) => {
            if (node instanceof OscillatorNode) node.stop()
            node.disconnect()
        })
        void audioContext.current?.close()
    }, [])

    const ensureAudio = () => {
        if (!audioContext.current) audioContext.current = new AudioContext()
        if (audioContext.current.state === 'suspended') void audioContext.current.resume()
        return audioContext.current
    }

    const playTravelChime = () => {
        if (!soundEnabled) return
        const context = ensureAudio()
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(440, context.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(660, context.currentTime + 0.18)
        gain.gain.setValueAtTime(0.0001, context.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.06, context.currentTime + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.28)
        oscillator.connect(gain).connect(context.destination)
        oscillator.start()
        oscillator.stop(context.currentTime + 0.3)
    }

    const startAmbient = () => {
        if (ambientNodes.current.length) return
        const context = ensureAudio()
        const master = context.createGain()
        master.gain.value = 0.018
        master.connect(context.destination)
        const nodes: Array<OscillatorNode | GainNode> = [master]
        ;[110, 164.81, 220].forEach((frequency) => {
            const oscillator = context.createOscillator()
            oscillator.type = 'sine'
            oscillator.frequency.value = frequency
            oscillator.connect(master)
            oscillator.start()
            nodes.push(oscillator)
        })
        ambientNodes.current = nodes
    }

    const stopAmbient = () => {
        ambientNodes.current.forEach((node) => {
            if (node instanceof OscillatorNode) node.stop()
            node.disconnect()
        })
        ambientNodes.current = []
    }

    const toggleSound = () => {
        const next = !soundEnabled
        setSoundEnabled(next)
        localStorage.setItem('portfolio-sound', next ? 'on' : 'off')
        if (next) startAmbient()
        else stopAmbient()
    }

    const openSection = (section: SectionId) => {
        const target = mapTargets.find((item) => item.id === section)
        if (target) setAvatar({ x: target.x, y: target.y })
        setPanel(section)
        playTravelChime()
    }

    const openExperience = (id: ExperienceId) => {
        const target = mapTargets.find((item) => item.id === id)
        if (target) setAvatar({ x: target.x, y: target.y })
        setVisited((current) => current.includes(id) ? current : [...current, id])
        setPanel(id)
        playTravelChime()
    }

    const travelTo = (target: MapTarget) => {
        if (travelTimer.current) window.clearTimeout(travelTimer.current)
        setAvatar({ x: target.x, y: target.y })
        if (target.kind === 'mission') {
            const id = target.id as ExperienceId
            setVisited((current) => current.includes(id) ? current : [...current, id])
        }
        playTravelChime()
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        travelTimer.current = window.setTimeout(() => setPanel(target.id), reduceMotion ? 0 : 520)
    }

    const navigation: SectionId[] = ['about', 'experiences', 'skills', 'studies', 'contact']

    return (
        <div className="adventure-app">
            <aside className="game-sidebar" aria-label={locale === 'fr' ? 'Navigation principale' : 'Main navigation'}>
                <div className="brand-block">
                    <div className="brand-mark"><Compass aria-hidden="true" weight="duotone" /></div>
                    <div><strong>Willy Somkhit</strong><span>Software Engineer</span></div>
                </div>

                <nav className="desktop-nav">
                    {navigation.map((section) => {
                        const Icon = navIcons[section]
                        return (
                            <button key={section} type="button" onClick={() => openSection(section)}>
                                <Icon aria-hidden="true" weight="duotone" />
                                <span>{t(copy.nav[section], locale)}</span>
                                {section === 'experiences' && <small>{visited.length}/5</small>}
                            </button>
                        )
                    })}
                </nav>

                <div className="sidebar-actions">
                    <button type="button" className="utility-button" onClick={toggleSound} aria-pressed={soundEnabled}>
                        {soundEnabled ? <SpeakerHigh aria-hidden="true" /> : <SpeakerSlash aria-hidden="true" />}
                        <span>{soundEnabled ? (locale === 'fr' ? 'Son activé' : 'Sound on') : (locale === 'fr' ? 'Son coupé' : 'Sound off')}</span>
                    </button>
                    <div className="locale-switch" aria-label={locale === 'fr' ? 'Choisir la langue' : 'Choose language'}>
                        <button type="button" className={locale === 'fr' ? 'active' : ''} onClick={() => setLocale('fr')} aria-pressed={locale === 'fr'}>FR</button>
                        <button type="button" className={locale === 'en' ? 'active' : ''} onClick={() => setLocale('en')} aria-pressed={locale === 'en'}>EN</button>
                    </div>
                </div>
            </aside>

            <main className="world-stage" id="main">
                <header className="map-intro">
                    <div>
                        <p>{locale === 'fr' ? 'Portfolio interactif' : 'Interactive portfolio'}</p>
                        <h1>{t(copy.intro.title, locale)}</h1>
                        <span>{t(copy.intro.body, locale)}</span>
                    </div>
                    <div className="mobile-utilities">
                        <button type="button" className="icon-button" onClick={toggleSound} aria-label={soundEnabled ? (locale === 'fr' ? 'Couper le son' : 'Mute') : (locale === 'fr' ? 'Activer le son' : 'Enable sound')}>
                            {soundEnabled ? <SpeakerHigh aria-hidden="true" /> : <SpeakerSlash aria-hidden="true" />}
                        </button>
                        <button type="button" className="language-button" onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}>
                            {locale === 'fr' ? 'EN' : 'FR'}
                        </button>
                    </div>
                </header>

                <AdventureMap locale={locale} targets={mapTargets} avatar={avatar} visited={visited} onTravel={travelTo} />

                <div className="mission-status" aria-live="polite">
                    <ListChecks aria-hidden="true" weight="duotone" />
                    <span>{locale === 'fr'
                        ? `${visited.length} mission${visited.length > 1 ? 's' : ''} découverte${visited.length > 1 ? 's' : ''}`
                        : `${visited.length} mission${visited.length === 1 ? '' : 's'} discovered`}</span>
                </div>
            </main>

            <nav className="mobile-nav" aria-label={locale === 'fr' ? 'Navigation mobile' : 'Mobile navigation'}>
                {navigation.map((section) => {
                    const Icon = navIcons[section]
                    return (
                        <button key={section} type="button" onClick={() => openSection(section)}>
                            <Icon aria-hidden="true" weight="duotone" />
                            <span>{t(copy.nav[section], locale)}</span>
                        </button>
                    )
                })}
            </nav>

            {panel && (
                <ContentPanel key={panel} panel={panel} locale={locale} visited={visited} onClose={() => setPanel(null)} onSelectExperience={openExperience} />
            )}
        </div>
    )
}

export default App
