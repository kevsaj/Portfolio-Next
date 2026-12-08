import Link from 'next/link';
import { BOOKING_URL, CONTACT_EMAIL, REVIEW_URL } from '../utils/site';
import Logo from './Logo';

const columns: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
    {
        title: 'Studio',
        links: [
            { href: '/#services', label: 'Services' },
            { href: '/#process', label: 'How it works' },
            { href: '/#work', label: 'Work' },
            { href: '/#contact', label: 'Contact' },
        ],
    },
    {
        title: 'Things I made',
        links: [
            { href: '/loopbot', label: 'LoopBot game' },
            { href: '/goodsprout', label: 'Goodsprout app' },
            { href: '/hmi', label: 'Machine HMI case study' },
        ],
    },
    {
        title: 'Kevin',
        links: [
            { href: '/about', label: 'About & résumé' },
            { href: 'https://github.com/kevsaj', label: 'GitHub', external: true },
            { href: 'https://www.linkedin.com/in/kevin-sajan/', label: 'LinkedIn', external: true },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="mt-12 border-t border-k-line/70 bg-k-surface/60">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-12 md:gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
                <div className="col-span-2 md:col-span-1">
                    <div className="flex items-center gap-2.5">
                        <Logo className="h-9 w-9" />
                        <span className="font-wide text-lg font-extrabold">KIS Studios</span>
                    </div>
                    <p className="mt-3 max-w-xs text-k-muted">Keep it simple. Websites, apps, games and tools built by Kevin Sajan in Toronto.</p>
                    <p className="mt-4 space-y-1 text-k-muted">
                        <a href={`mailto:${CONTACT_EMAIL}`} className="block font-medium text-k-ink underline decoration-k-line underline-offset-4 hover:decoration-k-amber">{CONTACT_EMAIL}</a>
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="block font-medium text-k-ink underline decoration-k-line underline-offset-4 hover:decoration-k-amber">Book a free 30-minute call</a>
                    </p>
                </div>
                {columns.map((c) => (
                    <nav key={c.title} aria-label={c.title}>
                        <h2 className="text-sm font-semibold text-k-ink">{c.title}</h2>
                        <ul className="mt-3 space-y-1">
                            {c.links.map((l) => (
                                <li key={l.href}>
                                    {l.external ? (
                                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-k-muted hover:text-k-ink">{l.label}</a>
                                    ) : (
                                        <Link href={l.href} className="inline-flex min-h-10 items-center text-k-muted hover:text-k-ink">{l.label}</Link>
                                    )}
                                </li>
                            ))}
                            {c.title === 'Studio' && REVIEW_URL && (
                                <li>
                                    <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-k-muted hover:text-k-ink">Review us on Google</a>
                                </li>
                            )}
                        </ul>
                    </nav>
                ))}
            </div>
            <div className="border-t border-k-line/60">
                <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-k-muted">© {new Date().getFullYear()} KIS Studios, Toronto</p>
            </div>
        </footer>
    );
}
