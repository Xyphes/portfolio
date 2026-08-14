import { useEffect, useRef } from 'react'

const clamp = (value: number) => Math.min(1, Math.max(0, value))

export const MotionLayer = () => {
    const progressRef = useRef<HTMLSpanElement>(null)

    useEffect(() => {
        const root = document.documentElement
        const progress = progressRef.current
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('.section-heading, .contact-card'))
        const motionTargets = Array.from(document.querySelectorAll<HTMLElement>(
            '.hero, .engineering-map, .kinetic-strip, .section-cases .reveal, .journey-layout, .expertise-explorer, .contact-card',
        ))
        let scrollFrame: number | null = null
        let scrollEndTimer: number | null = null
        let scrolling = false

        const updateProgress = () => {
            scrollFrame = null
            if (!progress) return
            const maximumScroll = Math.max(root.scrollHeight - window.innerHeight, 0)
            const value = maximumScroll === 0 ? 0 : clamp(window.scrollY / maximumScroll)
            progress.style.transform = `scaleX(${value.toFixed(4)})`
        }

        const finishScrolling = () => {
            scrollEndTimer = null
            scrolling = false
            root.classList.remove('is-scrolling')
        }

        const handleScroll = () => {
            if (!scrolling) {
                scrolling = true
                root.classList.add('is-scrolling')
            }
            if (scrollEndTimer !== null) window.clearTimeout(scrollEndTimer)
            scrollEndTimer = window.setTimeout(finishScrolling, 140)
            if (scrollFrame === null) scrollFrame = window.requestAnimationFrame(updateProgress)
        }

        const handleResize = () => {
            if (scrollFrame === null) scrollFrame = window.requestAnimationFrame(updateProgress)
        }

        const handlePreferenceChange = () => {
            if (reducedMotion.matches) revealTargets.forEach((target) => target.classList.add('is-motion-visible'))
            handleResize()
        }

        const handleVisibilityChange = () => {
            if (document.hidden) motionTargets.forEach((target) => target.classList.remove('is-motion-active'))
        }

        const revealObserver = reducedMotion.matches || !('IntersectionObserver' in window)
            ? null
            : new IntersectionObserver(
                (entries) => entries.forEach((entry) => {
                    if (!entry.isIntersecting) return
                    ;(entry.target as HTMLElement).classList.add('is-motion-visible')
                    revealObserver?.unobserve(entry.target)
                }),
                { threshold: 0.18 },
            )

        if (revealObserver) revealTargets.forEach((target) => revealObserver.observe(target))
        else revealTargets.forEach((target) => target.classList.add('is-motion-visible'))

        const motionObserver = reducedMotion.matches || !('IntersectionObserver' in window)
            ? null
            : new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        ;(entry.target as HTMLElement).dataset.motionRatio = entry.isIntersecting
                            ? entry.intersectionRatio.toFixed(4)
                            : '0'
                    })
                    const visibleTargets = motionTargets
                        .filter((target) => Number(target.dataset.motionRatio ?? 0) > 0)
                        .sort((a, b) => Number(b.dataset.motionRatio) - Number(a.dataset.motionRatio))
                    motionTargets.forEach((target) => target.classList.remove('is-motion-active'))
                    if (!document.hidden) visibleTargets.slice(0, window.matchMedia('(pointer: coarse)').matches ? 1 : 2)
                        .forEach((target) => target.classList.add('is-motion-active'))
                },
                { threshold: [0.01, 0.15, 0.35, 0.6] },
            )

        if (motionObserver) motionTargets.forEach((target) => motionObserver.observe(target))
        else motionTargets.forEach((target) => target.classList.add('is-motion-active'))

        window.addEventListener('scroll', handleScroll, { passive: true })
        window.addEventListener('resize', handleResize, { passive: true })
        document.addEventListener('visibilitychange', handleVisibilityChange)
        reducedMotion.addEventListener('change', handlePreferenceChange)
        handleResize()

        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', handleResize)
            document.removeEventListener('visibilitychange', handleVisibilityChange)
            reducedMotion.removeEventListener('change', handlePreferenceChange)
            revealObserver?.disconnect()
            motionObserver?.disconnect()
            root.classList.remove('is-scrolling')
            if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame)
            if (scrollEndTimer !== null) window.clearTimeout(scrollEndTimer)
        }
    }, [])

    return (
        <div className="motion-layer" aria-hidden="true">
            <div className="scroll-progress-indicator">
                <span ref={progressRef} className="scroll-progress-indicator-fill" />
            </div>
        </div>
    )
}
