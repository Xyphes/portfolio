import React from 'react'
import { MdEmail } from 'react-icons/md'
import { FaGithub, FaLinkedin, FaDiscord } from 'react-icons/fa'

export const ContactSection: React.FC = () => (
    <section>
        <h2 className="text-2xl font-semibold text-[rgb(var(--color-text))]">Contact</h2>
        <div className="mt-8 space-y-6">
            <div className="flex items-center gap-4">
                <MdEmail className="text-2xl text-[rgb(var(--color-primary))]" />
                <a href="mailto:willy.somkhit@epita.fr" className="text-base text-[rgb(var(--color-text))/0.9] hover:text-[rgb(var(--color-primary))] transition-colors">
                    willy.somkhit@epita.fr
                </a>
            </div>
            <div className="flex items-center gap-4">
                <FaGithub className="text-2xl text-[rgb(var(--color-primary))]" />
                <a href="https://github.com/Xyphes" target="_blank" rel="noopener noreferrer" className="text-base text-[rgb(var(--color-text))/0.9] hover:text-[rgb(var(--color-primary))] transition-colors">
                    github.com/Xyphes
                </a>
            </div>
            <div className="flex items-center gap-4">
                <FaLinkedin className="text-2xl text-[rgb(var(--color-primary))]" />
                <a href="https://www.linkedin.com/in/willy-somkhit/" target="_blank" rel="noopener noreferrer" className="text-base text-[rgb(var(--color-text))/0.9] hover:text-[rgb(var(--color-primary))] transition-colors">
                    linkedin.com/in/willy-somkhit
                </a>
            </div>
            <div className="flex items-center gap-4">
                <FaDiscord className="text-2xl text-[rgb(var(--color-primary))]" />
                <a href="https://discord.com/users/410510463240241163" target="_blank" rel="noopener noreferrer" className="text-base text-[rgb(var(--color-text))/0.9] hover:text-[rgb(var(--color-primary))] transition-colors">
                    Xyphes
                </a>
            </div>
        </div>
    </section>
)
