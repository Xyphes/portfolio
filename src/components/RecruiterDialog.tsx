import { useEffect, useRef, type RefObject } from 'react'
import { recruiterProofs } from '../data/portfolio'

type RecruiterDialogProps = {
    open: boolean
    onClose: () => void
    triggerRef: RefObject<HTMLElement | null>
}

export const RecruiterDialog = ({ open, onClose, triggerRef }: RecruiterDialogProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const closeButtonRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return

        if (open && !dialog.open) {
            dialog.showModal()
            window.requestAnimationFrame(() => closeButtonRef.current?.focus())
        } else if (!open && dialog.open) {
            dialog.close()
        }
    }, [open])

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return

        const handleClose = () => {
            onClose()
            triggerRef.current?.focus()
        }

        const handleCancel = (event: Event) => {
            event.preventDefault()
            dialog.close()
        }

        const handleBackdropClick = (event: MouseEvent) => {
            if (event.target === dialog) dialog.close()
        }

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && dialog.open) {
                event.preventDefault()
                dialog.close()
            }
        }

        dialog.addEventListener('close', handleClose)
        dialog.addEventListener('cancel', handleCancel)
        dialog.addEventListener('click', handleBackdropClick)
        window.addEventListener('keydown', handleEscape)
        return () => {
            dialog.removeEventListener('close', handleClose)
            dialog.removeEventListener('cancel', handleCancel)
            dialog.removeEventListener('click', handleBackdropClick)
            window.removeEventListener('keydown', handleEscape)
        }
    }, [onClose, triggerRef])

    return (
        <dialog
            ref={dialogRef}
            className="recruiter-dialog"
            aria-labelledby="recruiter-title"
            aria-describedby="recruiter-description"
        >
            <div className="recruiter-dialog-shell">
                <div className="dialog-topline">
                    <span><i /> MODE RECRUTEUR · SYNTHÈSE</span>
                    <button ref={closeButtonRef} type="button" onClick={() => dialogRef.current?.close()}>
                        Fermer <span aria-hidden="true">×</span>
                    </button>
                </div>

                <div className="dialog-intro">
                    <span className="section-index">L’ESSENTIEL EN 60 SECONDES</span>
                    <h2 id="recruiter-title">Pourquoi mon profil mérite une conversation.</h2>
                    <p id="recruiter-description">
                        Élève-ingénieur EPITA en dernière année, je recherche un CDI dès septembre 2026.
                        Mon parcours réunit développement full-stack, cartographie, mobile et culture de la qualité.
                    </p>
                </div>

                <ol className="recruiter-proof-list">
                    {recruiterProofs.map((proof, index) => (
                        <li key={proof.value}>
                            <span className="proof-order">0{index + 1}</span>
                            <strong>{proof.value}</strong>
                            <p>{proof.label}</p>
                        </li>
                    ))}
                </ol>

                <div className="dialog-footer">
                    <div>
                        <span>LE SIGNAL FORT</span>
                        <p>
                            Je ne présente pas seulement des technologies : je montre où et pourquoi je les ai utilisées.
                        </p>
                    </div>
                    <a href="/CV_SOMKHIT_Willy_FR%26ENG.pdf" download="CV_SOMKHIT_Willy_FR&ENG.pdf">
                        Télécharger le CV <span aria-hidden="true">↓</span>
                    </a>
                </div>
            </div>
        </dialog>
    )
}
