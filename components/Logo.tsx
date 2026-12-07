/**
 * KIS Studios mark: a navy key-cap with an amber "K" and a green status light,
 * like a labelled button on a machine control panel. Same drawing as public/icon.svg.
 */
export default function Logo({ className = 'h-8 w-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
            <rect x="2" y="2" width="60" height="60" rx="14" fill="#121A2B" />
            <rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#E8A317" strokeOpacity="0.35" strokeWidth="2" />
            <path d="M19 16v32" stroke="#E8A317" strokeWidth="8" strokeLinecap="round" />
            <path d="M40 16 25 32 40 48" fill="none" stroke="#E8A317" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="50.5" cy="13.5" r="4" fill="#22A058" />
        </svg>
    );
}
