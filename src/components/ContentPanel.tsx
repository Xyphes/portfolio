import { useEffect, useRef } from 'react'
import {
    Check,
    DownloadSimple,
    EnvelopeSimple,
    GithubLogo,
    LinkedinLogo,
    MapPin,
    X,
} from '@phosphor-icons/react'
import {
    experiences,
    skillGroups,
    studies,
    t,
    type ExperienceId,
    type Locale,
    type SectionId,
} from '../data/portfolio'

type PanelId = SectionId | ExperienceId

type Props = {
    panel: PanelId
    locale: Locale
    visited: ExperienceId[]
    onClose: () => void
    onSelectExperience: (id: ExperienceId) => void
}

const panelTitle: Record<SectionId, { fr: string; en: string }> = {
    about: { fr: 'À propos de Willy', en: 'About Willy' },
    experiences: { fr: 'Journal des missions', en: 'Mission journal' },
    skills: { fr: 'Inventaire des compétences', en: 'Skills inventory' },
    studies: { fr: 'Parcours académique', en: 'Academic journey' },
    contact: { fr: 'Établir le contact', en: 'Make contact' },
}

export function ContentPanel({ panel, locale, visited, onClose, onSelectExperience }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const previousFocusRef = useRef<HTMLElement | null>(null)
    const onCloseRef = useRef(onClose)
    const experience = experiences.find((item) => item.id === panel)

    useEffect(() => {
        onCloseRef.current = onClose
    }, [onClose])

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return
        previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                onCloseRef.current()
            }
        }
        dialog.showModal()
        window.addEventListener('keydown', handleKeyDown)
        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            if (dialog.open) dialog.close()
            previousFocusRef.current?.focus()
        }
    }, [])

    const title = experience ? experience.company : t(panelTitle[panel as SectionId], locale)

    return (
        <dialog ref={dialogRef} className="content-dialog" onCancel={(event) => { event.preventDefault(); onClose() }} aria-labelledby="panel-title">
            <div className="dialog-shell">
                <header className="dialog-header">
                    <div>
                        <p className="dialog-kicker">{locale === 'fr' ? 'Carnet d’aventure' : 'Adventure journal'}</p>
                        <h2 id="panel-title">{title}</h2>
                    </div>
                    <button className="icon-button" type="button" onClick={onClose} aria-label={locale === 'fr' ? 'Fermer' : 'Close'}>
                        <X aria-hidden="true" weight="bold" />
                    </button>
                </header>

                <div className="dialog-content">
                    {experience && <ExperienceView experienceId={experience.id} locale={locale} />}
                    {panel === 'about' && <AboutView locale={locale} />}
                    {panel === 'experiences' && <JournalView locale={locale} visited={visited} onSelectExperience={onSelectExperience} />}
                    {panel === 'skills' && <SkillsView locale={locale} />}
                    {panel === 'studies' && <StudiesView locale={locale} />}
                    {panel === 'contact' && <ContactView locale={locale} />}
                </div>
            </div>
        </dialog>
    )
}

function ExperienceView({ experienceId, locale }: { experienceId: ExperienceId; locale: Locale }) {
    const experience = experiences.find((item) => item.id === experienceId)
    if (!experience) return null
    return (
        <article className="experience-view">
            <div className="mission-heading">
                <div className="company-mark">
                    {experience.logo ? <img src={experience.logo} alt={`${experience.company} logo`} /> : <MapPin aria-hidden="true" weight="duotone" />}
                </div>
                <div>
                    <p className="role-title">{t(experience.role, locale)}</p>
                    <p className="period">{t(experience.period, locale)}</p>
                </div>
            </div>
            <p className="mission-summary">{t(experience.summary, locale)}</p>
            <div className="achievement-list">
                {experience.achievements[locale].map((achievement) => (
                    <div className="achievement" key={achievement}>
                        <Check aria-hidden="true" weight="bold" />
                        <span>{achievement}</span>
                    </div>
                ))}
            </div>
            <div className="tag-list" aria-label="Technologies">
                {experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
        </article>
    )
}

function AboutView({ locale }: { locale: Locale }) {
    return (
        <div className="about-layout">
            <img className="profile-photo" src="/images/me.jpg" alt={locale === 'fr' ? 'Portrait de Willy Somkhit' : 'Portrait of Willy Somkhit'} />
            <div className="about-copy">
                <p className="availability">{locale === 'fr' ? 'Disponible pour un CDI dès septembre 2026' : 'Available for a full-time role from September 2026'}</p>
                <p>{locale === 'fr'
                    ? 'Développeur fullstack et étudiant en dernière année du cycle ingénieur à EPITA, je construis des produits web, mobiles, cartographiques et sécurisés.'
                    : 'Full-stack developer and final-year Computer Engineering student at EPITA, building web, mobile, mapping and secure products.'}</p>
                <p>{locale === 'fr'
                    ? 'Curieux et rigoureux, j’aime comprendre les systèmes, automatiser les contrôles et travailler avec des équipes aux profils variés.'
                    : 'Curious and rigorous, I enjoy understanding systems, automating checks and collaborating with multidisciplinary teams.'}</p>
                <a className="primary-action" href="/CV-Somkhit-Willy-2026-FR-ENG.pdf" download>
                    <DownloadSimple aria-hidden="true" weight="bold" />
                    {locale === 'fr' ? 'Télécharger mon CV' : 'Download my resume'}
                </a>
            </div>
        </div>
    )
}

function JournalView({ locale, visited, onSelectExperience }: { locale: Locale; visited: ExperienceId[]; onSelectExperience: (id: ExperienceId) => void }) {
    return (
        <div>
            <p className="journal-intro">{locale === 'fr'
                ? `${visited.length} mission${visited.length > 1 ? 's' : ''} découverte${visited.length > 1 ? 's' : ''} sur 5. Toutes restent accessibles.`
                : `${visited.length} of 5 missions discovered. Every mission remains accessible.`}</p>
            <div className="journal-grid">
                {experiences.map((experience) => {
                    const discovered = visited.includes(experience.id)
                    return (
                        <button key={experience.id} type="button" className="journal-entry" onClick={() => onSelectExperience(experience.id)}>
                            <span className="journal-company">{experience.company}</span>
                            <span className="journal-role">{t(experience.role, locale)}</span>
                            <span className="journal-state">{discovered ? (locale === 'fr' ? 'Découverte' : 'Discovered') : (locale === 'fr' ? 'À explorer' : 'Explore')}</span>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

function SkillsView({ locale }: { locale: Locale }) {
    return (
        <div className="skills-grid">
            {skillGroups.map((group) => (
                <section className="skill-group" key={group.title.fr}>
                    <h3>{t(group.title, locale)}</h3>
                    <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </section>
            ))}
            <section className="passions-row">
                <h3>{locale === 'fr' ? 'Passions' : 'Interests'}</h3>
                <p>{locale === 'fr' ? 'Escalade, escrime, natation et voyage' : 'Climbing, fencing, swimming and traveling'}</p>
            </section>
        </div>
    )
}

function StudiesView({ locale }: { locale: Locale }) {
    return (
        <div className="studies-list">
            {studies.map((study) => (
                <article className="study-item" key={study.school}>
                    <img src={study.logo} alt="" />
                    <div>
                        <h3>{study.school}</h3>
                        <p>{t(study.title, locale)}</p>
                        {study.details[locale].length > 0 && (
                            <div className="study-details">{study.details[locale].map((detail) => <span key={detail}>{detail}</span>)}</div>
                        )}
                    </div>
                </article>
            ))}
        </div>
    )
}

function ContactView({ locale }: { locale: Locale }) {
    const contacts = [
        { label: 'willy.somkhit@epita.fr', href: 'mailto:willy.somkhit@epita.fr', icon: EnvelopeSimple },
        { label: 'linkedin.com/in/willy-somkhit', href: 'https://www.linkedin.com/in/willy-somkhit/', icon: LinkedinLogo },
        { label: 'github.com/Xyphes', href: 'https://github.com/Xyphes', icon: GithubLogo },
    ]
    return (
        <div className="contact-layout">
            <p>{locale === 'fr' ? 'Une opportunité, un projet ou simplement envie d’échanger ?' : 'Have an opportunity, a project or simply want to talk?'}</p>
            <div className="contact-list">
                {contacts.map(({ label, href, icon: Icon }) => (
                    <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                        <Icon aria-hidden="true" weight="duotone" />
                        <span>{label}</span>
                    </a>
                ))}
            </div>
        </div>
    )
}
