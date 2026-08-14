import { useEffect, useRef, type ReactNode } from 'react'

type RevealProps = {
    children: ReactNode
    className?: string
    delay?: number
}

export const Reveal = ({ children, className = '', delay = 0 }: RevealProps) => {
    const elementRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const element = elementRef.current
        if (!element) return

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            element.classList.add('is-visible')
            return
        }

        if (!('IntersectionObserver' in window)) {
            element.classList.add('is-visible')
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.classList.add('is-visible')
                    observer.unobserve(element)
                }
            },
            { threshold: 0.14 },
        )

        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={elementRef}
            className={`reveal ${className}`.trim()}
            style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
        >
            {children}
        </div>
    )
}
