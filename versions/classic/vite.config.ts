import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

const versionDirectory = dirname(fileURLToPath(import.meta.url))
const sourceDirectory = resolve(versionDirectory, 'source')
const outputDirectory = resolve(versionDirectory, '../../public/versions/classic')

const archiveNavigation = (): Plugin => ({
    name: 'portfolio-archive-navigation',
    transformIndexHtml: {
        order: 'pre',
        handler: (html) => ({
            html,
            tags: [
                {
                    tag: 'style',
                    injectTo: 'head',
                    children: `
                        .portfolio-archive-return {
                            position: fixed;
                            z-index: 9999;
                            right: max(1rem, env(safe-area-inset-right));
                            bottom: max(1rem, env(safe-area-inset-bottom));
                            display: inline-flex;
                            min-height: 2.75rem;
                            align-items: center;
                            gap: .55rem;
                            padding: .65rem 1rem;
                            border: 1px solid rgba(255,255,255,.3);
                            border-radius: 999px;
                            background: rgba(15,23,42,.92);
                            color: white;
                            font: 600 .82rem/1.2 ui-monospace, SFMono-Regular, Consolas, monospace;
                            text-decoration: none;
                            box-shadow: 0 .75rem 2.5rem rgba(15,23,42,.3);
                        }
                        .portfolio-archive-return:hover,
                        .portfolio-archive-return:focus-visible {
                            border-color: white;
                            outline: 2px solid white;
                            outline-offset: 3px;
                        }
                    `,
                },
                {
                    tag: 'a',
                    attrs: {
                        class: 'portfolio-archive-return',
                        href: '../../',
                        'aria-label': 'Revenir à la version actuelle du portfolio',
                    },
                    children: 'Version actuelle <span aria-hidden="true">↗</span>',
                    injectTo: 'body',
                },
            ],
        }),
    },
})

export default defineConfig({
    root: sourceDirectory,
    base: './',
    publicDir: false,
    plugins: [react(), tailwindcss(), archiveNavigation()],
    build: {
        outDir: outputDirectory,
        emptyOutDir: true,
    },
})
