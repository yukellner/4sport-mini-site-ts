/** An athlete on a racing handcycle. Drawn here because Font Awesome has no such icon. */
export const HandcycleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="1 2 63 46" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="14" cy="35" r="10.5" strokeWidth="3.5" />
        <circle cx="53" cy="37" r="8.5" strokeWidth="3.5" />
        <path d="M53 37 45 19M41 18.5h8" strokeWidth="3" />
        <path d="M19 20 27 32 51 37" strokeWidth="6" />
        <path d="M20 19 31 24.5 43 19" strokeWidth="4.5" />
        <circle cx="17" cy="9" r="5.5" fill="currentColor" stroke="none" />
    </svg>
)
