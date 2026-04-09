import React from 'react'
import { MdEmail } from 'react-icons/md'
import { FaGithub, FaLinkedin, FaDiscord } from 'react-icons/fa'

export const ContactSection: React.FC = () => (
    <section>
        <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">Contact</h2>
        <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3">
                <MdEmail className="text-lg text-[rgb(var(--color-primary))]" />
                <a href="mailto:willy.somkhit@epita.fr" className="text-sm text-[rgb(var(--color-text))/0.9] hover:text-[rgb(var(--color-primary))] transition-colors">
                    willy.somkhit@epita.fr
                </a>
            </div>
            <div className="flex items-center gap-3">
                <FaGithub className="text-lg text-[rgb(var(--color-primary))]" />
                <a href="https://github.com/Xyphes" target="_blank" rel="noopener noreferrer" className="text-sm text-[rgb(var(--color-text))/0.9] hover:text-[rgb(var(--color-primary))] transition-colors">
                    Github
                </a>
            </div>
            <div className="flex items-center gap-3">
                <FaLinkedin className="text-lg text-[rgb(var(--color-primary))]" />
                <a href="https://www.linkedin.com/in/willy-somkhit/" target="_blank" rel="noopener noreferrer" className="text-sm text-[rgb(var(--color-text))/0.9] hover:text-[rgb(var(--color-primary))] transition-colors">
                    Linkedin
                </a>
            </div>
            <div className="flex items-center gap-3">
                <FaDiscord className="text-lg text-[rgb(var(--color-primary))]" />
                <a href="https://discord.com/users/410510463240241163" target="_blank" rel="noopener noreferrer" className="text-sm text-[rgb(var(--color-text))/0.9] hover:text-[rgb(var(--color-primary))] transition-colors">
                    Xyphes
                </a>
            </div>
        </div>
    </section>
)
