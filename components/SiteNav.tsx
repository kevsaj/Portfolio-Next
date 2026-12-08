import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';

const links = [
    { href: '/#services', label: 'Services' },
    { href: '/#process', label: 'How it works' },
    { href: '/#work', label: 'Work' },
    { href: '/about', label: 'About & résumé' },
];

export default function SiteNav() {
    const [open, setOpen] = useState(false);
    const { pathname } = useRouter();
    const buttonRef = useRef<HTMLButtonElement>(null);

    // Escape closes the mobile menu and returns focus to the button that opened it.
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpen(false);
                buttonRef.current?.focus();
            }
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [open]);

    const isCurrent = (href: string) => !href.includes('#') && pathname.startsWith(href);

    return (
        <>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-k-ink focus:px-4 focus:py-3 focus:font-semibold focus:text-k-bg"
            >
                Skip to content
            </a>
            <header className="sticky top-0 z-50 border-b border-k-line/70 bg-k-bg/90 backdrop-blur supports-[backdrop-filter]:bg-k-bg/[0.88]">
                <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3" aria-label="Main">
                    <Link href="/" className="flex items-center gap-2.5 rounded-lg" onClick={() => setOpen(false)}>
                        <Logo className="h-9 w-9" />
                        <span className="font-wide text-lg font-extrabold text-k-ink">KIS Studios</span>
                    </Link>

                    <div className="hidden items-center gap-1 md:flex">
                        {links.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                aria-current={isCurrent(l.href) ? 'page' : undefined}
                                className="rounded-lg px-3 py-2 text-[0.95rem] font-medium text-k-muted transition-colors hover:bg-k-ink/5 hover:text-k-ink aria-[current=page]:text-k-ink aria-[current=page]:underline aria-[current=page]:decoration-k-amber aria-[current=page]:decoration-[3px] aria-[current=page]:underline-offset-8"
                            >
                                {l.label}
                            </Link>
                        ))}
                        <span className="mx-2 h-6 w-px bg-k-line" aria-hidden="true" />
                        <ThemeToggle />
                        <Link href="/#contact" className="ml-2 rounded-lg bg-k-ink px-4 py-2.5 text-sm font-semibold text-k-bg transition-colors hover:bg-k-ink/85">
                            Start a project
                        </Link>
                    </div>

                    <div className="flex items-center gap-2 md:hidden">
                        <ThemeToggle />
                        <button
                            ref={buttonRef}
                            type="button"
                            onClick={() => setOpen((o) => !o)}
                            className="flex h-11 w-11 items-center justify-center rounded-lg text-k-ink hover:bg-k-ink/5"
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                        >
                            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                                {open
                                    ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    : <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />}
                            </svg>
                        </button>
                    </div>
                </nav>

                {open && (
                    <div id="mobile-menu" className="border-t border-k-line/70 px-4 pb-5 pt-2 md:hidden">
                        <ul>
                            {links.map((l) => (
                                <li key={l.href}>
                                    <Link
                                        href={l.href}
                                        onClick={() => setOpen(false)}
                                        aria-current={isCurrent(l.href) ? 'page' : undefined}
                                        className="flex min-h-12 items-center border-b border-k-line/50 text-lg font-medium text-k-ink aria-[current=page]:text-k-amberink"
                                    >
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link href="/#contact" onClick={() => setOpen(false)} className="mt-4 flex min-h-12 items-center justify-center rounded-lg bg-k-ink font-semibold text-k-bg">
                            Start a project
                        </Link>
                    </div>
                )}
            </header>
        </>
    );
}
