import Image from 'next/image'
import Link from 'next/link'

const featured = [
    {
        href: '/loopbot',
        name: 'LoopBot',
        kind: 'Game for web, Android and iPhone',
        body: 'A coding puzzle game: program a little robot and climb a 50-floor skyscraper, learning loops, functions and logic on the way.',
        stack: 'React, TypeScript, Phaser, Capacitor',
        cta: 'Play the free demo',
        icon: '/loopbot/icon.webp',
    },
    {
        href: '/goodsprout',
        name: 'Goodsprout',
        kind: 'Android app',
        body: 'A free, private one-minute daily ritual for gratitude, self-kindness and one green action, with a drawn garden that grows every day you show up.',
        stack: 'React Native, Expo, SQLCipher',
        cta: 'See the app',
        icon: '/goodsprout/icon.webp',
    },
    {
        href: '/hmi',
        name: 'Operator screens for heavy machines',
        kind: 'Case study from my day job',
        body: 'How I build the in-cab displays and remote-control software that operators rely on to run mining equipment.',
        stack: 'C++, Qt/QML, Python, OPC UA',
        cta: 'Read the case study',
        icon: null,
    },
];

const earlier = [
    { name: 'Dev Web', body: 'A portal for developers to find news, job postings and industry podcasts in one place.', stack: 'MongoDB, Express, React, Node', href: 'https://github.com/kevsaj/Dev-Web', img: '/assets/DevWeb-thumb.webp' },
    { name: 'SpaceBook', body: 'A small social network that pulls in news, GIFs and weather through REST APIs while you chat with friends.', stack: 'JavaScript, Sass, MySQL', href: 'https://github.com/kevsaj/Spacebook', img: '/assets/SpaceBook-thumb.webp' },
    { name: 'PerfectPairings', body: 'Pick a dish and get the perfect drink to go with it, plus a GIF to seal the deal.', stack: 'HTML, CSS, JavaScript, REST APIs', href: 'https://github.com/nagck/perfectpairings', img: '/assets/PerfectPairings-thumb.webp' },
];

/** A tiny drawing of an operator display, standing in for an app icon on the HMI case study. */
function HmiIcon() {
    return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
            <rect width="96" height="96" rx="20" fill="#121A2B" />
            <rect x="14" y="20" width="68" height="44" rx="6" fill="none" stroke="#E8A317" strokeWidth="3" />
            <path d="M24 52a14 14 0 0 1 28 0" fill="none" stroke="#E8ECF2" strokeOpacity="0.5" strokeWidth="3" />
            <path d="M38 52l8-10" stroke="#E8A317" strokeWidth="3" strokeLinecap="round" />
            <rect x="58" y="30" width="16" height="5" rx="2" fill="#22A058" />
            <rect x="58" y="40" width="16" height="5" rx="2" fill="#E8ECF2" fillOpacity="0.4" />
            <rect x="58" y="50" width="10" height="5" rx="2" fill="#E8ECF2" fillOpacity="0.4" />
            <rect x="30" y="72" width="36" height="5" rx="2.5" fill="#E8ECF2" fillOpacity="0.35" />
        </svg>
    );
}

function Projects() {
    return (
        <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
            <h2 id="work-title" className="font-wide text-3xl font-extrabold text-k-ink md:text-5xl">Things I’ve built</h2>
            <p className="mt-4 max-w-2xl text-lg text-k-muted">Two products I designed, built and shipped on my own, and the kind of software I write at work.</p>

            <ul className="mt-12 border-t border-k-line">
                {featured.map((p) => (
                    <li key={p.href} className="border-b border-k-line">
                        <Link href={p.href} className="group grid grid-cols-[4.5rem_1fr] items-start gap-5 py-8 sm:grid-cols-[6rem_1fr_auto] sm:items-center sm:gap-8">
                            <span className="block h-[4.5rem] w-[4.5rem] overflow-hidden rounded-2xl sm:h-24 sm:w-24">
                                {p.icon ? (
                                    <Image src={p.icon} alt="" width={96} height={96} className="h-full w-full object-cover" unoptimized />
                                ) : (
                                    <HmiIcon />
                                )}
                            </span>
                            <span className="block">
                                <span className="block text-sm font-medium text-k-muted">{p.kind}</span>
                                <span className="font-wide mt-1 block text-2xl font-extrabold text-k-ink group-hover:underline group-hover:decoration-k-amber group-hover:decoration-[3px] group-hover:underline-offset-4">{p.name}</span>
                                <span className="mt-2 block max-w-2xl leading-relaxed text-k-muted">{p.body}</span>
                                <span className="mt-2 block text-sm text-k-muted"><span className="font-semibold text-k-ink">Built with</span> {p.stack}</span>
                            </span>
                            <span className="col-start-2 inline-flex min-h-11 items-center justify-self-start rounded-lg border border-k-ink/25 px-4 font-semibold text-k-ink transition-colors group-hover:border-k-ink group-hover:bg-k-ink group-hover:text-k-bg sm:col-start-auto">
                                {p.cta}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>

            <h3 className="mt-16 text-xl font-bold text-k-ink">Earlier web projects</h3>
            <p className="mt-1 text-k-muted">Earlier open-source web apps. The code is on GitHub.</p>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
                {earlier.map((p) => (
                    <li key={p.name} className="flex gap-4">
                        <Image src={p.img} alt={`${p.name} screenshot`} width={80} height={80} className="h-20 w-20 shrink-0 rounded-xl object-cover" unoptimized />
                        <div>
                            <p className="font-semibold text-k-ink">{p.name}</p>
                            <p className="mt-1 text-[0.95rem] text-k-muted">{p.body}</p>
                            <p className="mt-1 text-sm text-k-muted">{p.stack}</p>
                            <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-10 items-center font-semibold text-k-ink underline decoration-k-line decoration-2 underline-offset-4 hover:decoration-k-amber">
                                Code on GitHub<span className="sr-only"> for {p.name} (opens in a new tab)</span>
                            </a>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Projects;
