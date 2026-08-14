import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export type NavigationItem = {
    id: string
    label: string
}

type NavigationProps = {
    items: NavigationItem[]
    activeSection: string
    onOpenRecruiterMode: (trigger: HTMLButtonElement) => void
}

export const Navigation = ({ items, activeSection, onOpenRecruiterMode }: NavigationProps) => {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const navigationRef = useRef<HTMLElement>(null)

    useEffect(() => {
        if (!menuOpen) return

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false)
                menuButtonRef.current?.focus()
            }
        }

        window.addEventListener('keydown', closeOnEscape)
        return () => window.removeEventListener('keydown', closeOnEscape)
    }, [menuOpen])

    useLayoutEffect(() => {
        if (menuOpen) {
            navigationRef.current?.querySelector<HTMLAnchorElement>('a[href]')?.focus()
        }
    }, [menuOpen])

    const closeMenu = () => setMenuOpen(false)

    const focusSectionTitle = (sectionId: string) => {
        window.setTimeout(() => {
            const title = document.getElementById(sectionId)?.querySelector('h2')
            if (title instanceof HTMLElement) title.focus({ preventScroll: true })
        }, 0)
    }

    return (
        <header className="site-header">
            <a className="brand" href="#top" aria-label="Retour en haut de la page">
                <span className="brand-mark" aria-hidden="true">
                    WS
                </span>
                <span className="brand-copy">
                    <strong>Willy Somkhit</strong>
                    <span>Software Engineer</span>
                </span>
            </a>

            <button
                ref={menuButtonRef}
                className="menu-toggle"
                type="button"
                aria-expanded={menuOpen}
                aria-controls="main-navigation"
                onClick={() => setMenuOpen((current) => !current)}
            >
                <span>{menuOpen ? 'Fermer' : 'Menu'}</span>
                <span className="menu-toggle-lines" aria-hidden="true">
                    <i />
                    <i />
                </span>
            </button>

            <nav
                ref={navigationRef}
                id="main-navigation"
                className={`main-navigation ${menuOpen ? 'is-open' : ''}`}
                aria-label="Navigation principale"
            >
                {items.map((item) => (
                    <a
                        key={item.id}
                        href={`#${item.id}`}
                        aria-current={activeSection === item.id ? 'location' : undefined}
                        onClick={() => {
                            closeMenu()
                            focusSectionTitle(item.id)
                        }}
                    >
                        {item.label}
                    </a>
                ))}
                <a className="nav-classic-link" href="./versions/classic/" onClick={closeMenu}>
                    Version classique <span aria-hidden="true">↗</span>
                </a>
                <button
                    className="nav-express-button"
                    type="button"
                    onClick={(event) => {
                        const returnTarget = window.matchMedia('(max-width: 1023px)').matches
                            ? menuButtonRef.current ?? event.currentTarget
                            : event.currentTarget
                        closeMenu()
                        onOpenRecruiterMode(returnTarget)
                    }}
                >
                    Mode express <span aria-hidden="true">↗</span>
                </button>
            </nav>
        </header>
    )
}
