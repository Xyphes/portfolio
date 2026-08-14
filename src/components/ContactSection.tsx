import { useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { Reveal } from './Reveal'

const EMAIL = 'willy.somkhit@epita.fr'

export const ContactSection = () => {
    const [copyMessage, setCopyMessage] = useState('')

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL)
            setCopyMessage('Adresse copiée')
        } catch {
            setCopyMessage('Copie impossible, sélectionnez l’adresse')
        }

        window.setTimeout(() => setCopyMessage(''), 2400)
    }

    return (
        <section id="contact" className="section section-contact" aria-labelledby="contact-title">
            <Reveal>
                <div className="contact-card">
                    <div className="contact-grid" aria-hidden="true" />
                    <div className="contact-copy">
                        <span className="section-index">04 / CONTACT</span>
                        <h2 id="contact-title" tabIndex={-1}>Construisons quelque chose de clair, fiable et utile.</h2>
                        <p>
                            Une opportunité, un produit complexe ou simplement une bonne conversation technique ?
                            Écrivez-moi directement.
                        </p>
                    </div>

                    <div className="contact-actions">
                        <a className="contact-email" href={`mailto:${EMAIL}`}>
                            <span>ME CONTACTER</span>
                            <strong>{EMAIL}</strong>
                            <i aria-hidden="true">↗</i>
                        </a>
                        <button type="button" className="copy-button" onClick={copyEmail}>
                            {copyMessage || 'Copier l’adresse'}
                        </button>
                        <span className="sr-only" aria-live="polite">{copyMessage}</span>
                    </div>

                    <div className="contact-bottom">
                        <div className="availability">
                            <i aria-hidden="true" />
                            <span><strong>Ouvert aux échanges</strong>Paris · France</span>
                        </div>
                        <div className="social-links">
                            <a href="https://github.com/Xyphes" target="_blank" rel="noopener noreferrer" aria-label="GitHub de Willy Somkhit, nouvel onglet">
                                <FaGithub aria-hidden="true" /> GitHub <span aria-hidden="true">↗</span>
                            </a>
                            <a href="https://www.linkedin.com/in/willy-somkhit/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Willy Somkhit, nouvel onglet">
                                <FaLinkedinIn aria-hidden="true" /> LinkedIn <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    )
}
