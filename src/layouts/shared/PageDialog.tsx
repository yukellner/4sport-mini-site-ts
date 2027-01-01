import React, { useEffect, useRef } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faXmark } from "@fortawesome/free-solid-svg-icons"

/** A full panel over the page. The browser's own dialog handles Escape and keeps the keyboard focus inside */
export const PageDialog: React.FC<{ label: string, className?: string, onClose: () => void, children: React.ReactNode }> = ({ label, className = '', onClose, children }) => {
    const ref = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = ref.current
        dialog?.showModal()
        document.body.classList.add('lightbox-open')
        return () => {
            dialog?.close()
            document.body.classList.remove('lightbox-open')
        }
    }, [])

    return (
        <dialog ref={ref} className={`page-dialog ${className}`} aria-label={label} onCancel={onClose}
            onClick={ev => ev.target === ev.currentTarget && onClose()}>
            <div className="page-dialog__inner">
                <button type="button" className="page-dialog__close" aria-label="סגירה" onClick={onClose}><FontAwesomeIcon icon={faXmark} /></button>
                {children}
            </div>
        </dialog>
    )
}
