import Link from 'next/link';
import { useRouter } from 'next/router';
import SiteHead from '../components/SiteHead';
import SiteNav from '../components/SiteNav';
import Footer from '../components/Footer';

const routes = [
    { href: '/', label: 'Home', note: 'Services, the project builder and how I work' },
    { href: '/#work', label: 'Work', note: 'LoopBot, Goodsprout and the HMI case study' },
    { href: '/about', label: 'About & résumé', note: 'For employers and the curious' },
    { href: '/#contact', label: 'Contact', note: 'Tell me what you’re building' },
];

export default function NotFound() {
    // The 404 page is static, so the address that was asked for is only known once the router is ready in the browser.
    const router = useRouter();
    const path = router.isReady ? router.asPath.split(/[?#]/)[0] : '';

    return (
        <>
            <SiteHead title="Page not found | KIS Studios" description="This page doesn’t exist. Head back to KIS Studios for websites, apps, games and tools by Kevin Sajan." path="/404" />
            <SiteNav />
            <main id="main" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[1fr_1.1fr] md:py-24">
                <div>
                    <p className="font-semibold text-k-amberink">Error 404</p>
                    <h1 className="mt-2 font-wide text-4xl font-extrabold leading-[1.05] text-k-ink md:text-6xl">No signal on this route.</h1>
                    <p className="mt-5 max-w-md text-lg text-k-muted">
                        The page you asked for doesn’t exist, or it moved. On a machine screen I’d rather show “unavailable” than a wrong number, so here’s an honest one.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link href="/" className="inline-flex min-h-12 items-center rounded-lg bg-k-ink px-5 font-semibold text-k-bg hover:bg-k-ink/90">
                            Back to the homepage
                        </Link>
                        <Link href="/#contact" className="inline-flex min-h-12 items-center rounded-lg border border-k-line bg-k-surface px-5 font-semibold text-k-ink hover:border-k-ink/40">
                            Start a project
                        </Link>
                    </div>
                </div>

                <div className="rounded-2xl bg-k-panel p-5 text-white shadow-xl shadow-k-ink/10 md:p-7">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <p className="font-semibold">Route status</p>
                        <p className="flex items-center gap-2 text-sm text-white/80">
                            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-60 motion-reduce:hidden" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-400" />
                            </span>
                            Fault
                        </p>
                    </div>
                    <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 font-mono text-sm">
                        <dt className="text-white/60">requested</dt>
                        <dd className="truncate text-white">{path || '…'}</dd>
                        <dt className="text-white/60">status</dt>
                        <dd className="text-red-300">404, not found</dd>
                        <dt className="text-white/60">reading</dt>
                        <dd className="text-white">unavailable</dd>
                    </dl>
                    <p className="mt-6 text-sm font-semibold text-white/80">Working routes</p>
                    <ul className="mt-2 divide-y divide-white/10">
                        {routes.map((r) => (
                            <li key={r.href}>
                                <Link href={r.href} className="group flex items-center justify-between gap-4 py-3">
                                    <span>
                                        <span className="block font-semibold text-white group-hover:text-k-amber">{r.label}</span>
                                        <span className="block text-sm text-white/65">{r.note}</span>
                                    </span>
                                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-k-go" aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </main>
            <Footer />
        </>
    );
}
