import Image from 'next/image';
import Link from 'next/link';
import SiteHead, { SITE_URL } from '../../components/SiteHead';
import SiteNav from '../../components/SiteNav';
import Footer from '../../components/Footer';
import CtaBanner from '../../components/CtaBanner';
import ScrollAnimation from '../../components/ScrollAnimation';

/** Flip to true on launch day: the button becomes "Get it on Google Play" and the launch note goes away. */
const PLAY_LIVE = false;
const PLAY_URL = 'https://play.google.com/store/apps/details?id=app.goodsprout';

const OG_ALT = 'The Goodsprout logo next to a drawn garden with a potted plant, a bike, a veggie patch and a pond.';

const steps = [
    { img: '01-today', title: 'Notice the good', body: 'Write one thing you’re grateful for and one kind line to yourself.', alt: 'The Today screen with a growing garden and a note from the guide.' },
    { img: '03-green', title: 'Do one green thing', body: 'Small actions with honest numbers, and a source for every figure.', alt: 'Choosing a green action, like taking transit, with about 1.3 kg of CO2 saved.' },
    { img: '06-today-still', title: 'Pick your look', body: 'Bloom is colourful and lively. Still is quiet paper and ink.', alt: 'The Still look: the same garden drawn in calm ink lines.' },
    { img: '07-journal', title: 'Keep your journal', body: 'Look back on the good, and pull a leaf from the gratitude jar on a hard day.', alt: 'The journal, with a gratitude jar and past entries.' },
];

const promises = [
    'No ads, no subscription and nothing locked.',
    'No account. Your journal is encrypted and stays on your phone.',
    'We never sell your data.',
    'It counts the days you show up, not a streak, so a missed day never shrinks your garden.',
];

const stack = [
    { group: 'App', items: [
        { name: 'React Native', note: '0.88, one TypeScript codebase' },
        { name: 'Expo SDK 58', note: 'Expo Router, native modules and dev builds' },
        { name: 'Zustand', note: 'Small, fast app state' },
    ] },
    { group: 'Data & privacy', items: [
        { name: 'SQLite + SQLCipher', note: 'Encrypted on-device journal with versioned migrations' },
        { name: 'Keychain / Keystore', note: 'Hardware-backed key storage' },
        { name: 'AES-256-GCM', note: 'Backups sealed with a recovery key only you hold' },
    ] },
    { group: 'Art & motion', items: [
        { name: 'react-native-svg', note: 'The garden is vector art, drawn in two looks' },
        { name: 'Low-end friendly', note: 'Still mode has no idle motion and respects Reduce Motion' },
        { name: 'Share cards', note: 'Rendered on the phone with react-native-view-shot' },
    ] },
    { group: 'Quality', items: [
        { name: 'Jest', note: 'Tests for growth, impact, encryption, restore and the database' },
        { name: 'Accessibility checks', note: 'Small to large phones, with large and bold text' },
        { name: 'Local reminders', note: 'Scheduled on the phone, no server involved' },
    ] },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'Goodsprout',
    url: `${SITE_URL}/goodsprout`,
    image: `${SITE_URL}/goodsprout/icon.webp`,
    description: 'A free, private one-minute daily ritual: notice something good, be kind to yourself, and do one green thing. No ads, no account.',
    operatingSystem: 'Android',
    applicationCategory: 'HealthApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'CAD' },
    author: { '@id': `${SITE_URL}/#business` },
    publisher: { '@id': `${SITE_URL}/#business` },
};

const card = 'rounded-2xl border border-[#E2DACB] bg-white p-5 shadow-sm dark:border-gray-700/60 dark:bg-gray-800/70';

export default function Goodsprout() {
    return (
        <>
            <SiteHead
                title="Goodsprout: grow a little good every day | KIS Studios"
                description="A free, private one-minute daily ritual: notice something good, be kind to yourself, and do one green thing. Watch your garden grow. No ads, no account."
                path="/goodsprout"
                jsonLd={jsonLd}
                social={{
                    title: 'Goodsprout: grow a little good every day',
                    description: 'A free, private one-minute daily ritual for gratitude, self-kindness and one green action. No ads, no account.',
                }}
                image={{ url: `${SITE_URL}/goodsprout/og-goodsprout-1200x630.png`, width: 1200, height: 630, alt: OG_ALT }}
                icons={[
                    { rel: 'icon', href: '/goodsprout/favicon-32.png', sizes: '32x32', type: 'image/png' },
                    { rel: 'apple-touch-icon', href: '/goodsprout/apple-touch-icon-180.png', sizes: '180x180' },
                ]}
                themeColor="#2B7339"
            />
            <SiteNav />
            <main id="main">
                {/* Hero */}
                <section className="mx-auto max-w-6xl px-4 pt-12 pb-14 md:pt-20">
                    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_1.1fr]">
                        <div>
                            <div className="flex flex-wrap items-center gap-3">
                                <Image src="/goodsprout/icon.webp" alt="" width={56} height={56} className="h-14 w-14 rounded-2xl shadow-md" unoptimized priority />
                                <p className="min-w-0 break-words text-2xl font-bold text-gray-900 dark:text-white">Goodsprout</p>
                            </div>
                            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 [text-wrap:balance] dark:text-white sm:text-5xl md:text-6xl">
                                Grow a little good every day
                            </h1>
                            <p className="mt-5 max-w-xl text-lg text-gray-700 dark:text-gray-300 md:text-xl">
                                A one-minute daily ritual: notice something you&apos;re grateful for, be kind to yourself, and do one small
                                green thing. Your garden grows every day you show up.
                            </p>
                            <div className="mt-8">
                                <a
                                    href={PLAY_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-12 max-w-full items-center justify-center rounded-3xl bg-[#2B7339] px-7 py-3 text-center font-bold text-white shadow-lg transition hover:bg-[#235f2f] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 dark:bg-[#7BC47F] dark:text-[#10200F] dark:hover:bg-[#8fd193]"
                                >
                                    {PLAY_LIVE ? 'Get it on Google Play' : 'Coming soon to Google Play'}
                                </a>
                                {!PLAY_LIVE && (
                                    <p className="mt-3 text-base text-gray-600 dark:text-gray-400">Free for Android. Launching February 2027.</p>
                                )}
                            </div>
                        </div>
                        <Image
                            src="/goodsprout/garden.webp"
                            alt="A drawn garden: a potted plant in bloom, a tree, a bike, a veggie patch, a compost bin, wildflowers, a pond, a bee and a butterfly."
                            width={1100}
                            height={661}
                            className="h-auto w-full rounded-3xl shadow-2xl"
                            unoptimized
                            priority
                        />
                    </div>
                </section>

                {/* How it works */}
                <ScrollAnimation animation="fadeInUp">
                    <section className="mx-auto max-w-6xl px-4 py-14">
                        <div className="mx-auto mb-10 max-w-2xl text-center">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">How it works</h2>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                                Three short questions, then one piece of real good news for the planet. Skip anything you like.
                            </p>
                        </div>
                        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {steps.map((s) => (
                                <li key={s.img} className={`${card} text-center`}>
                                    <Image
                                        src={`/goodsprout/${s.img}.webp`}
                                        alt={s.alt}
                                        width={540}
                                        height={960}
                                        className="mx-auto mb-4 h-auto w-full max-w-[270px] rounded-xl border border-[#E2DACB] dark:border-gray-700"
                                        unoptimized
                                        loading="lazy"
                                    />
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{s.title}</h3>
                                    <p className="mt-2 text-gray-600 dark:text-gray-300">{s.body}</p>
                                </li>
                            ))}
                        </ol>
                    </section>
                </ScrollAnimation>

                {/* Free promise */}
                <ScrollAnimation animation="fadeInUp">
                    <section className="mx-auto max-w-6xl px-4 py-14">
                        <div className="rounded-3xl bg-[#E3EFDF] px-5 py-10 text-center dark:bg-[#26362A] md:px-12">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">Free for everyone, for good</h2>
                            <ul className="mx-auto mt-6 grid max-w-2xl gap-3 text-left text-lg text-gray-800 dark:text-gray-100">
                                {promises.map((p) => (
                                    <li key={p} className="flex gap-3">
                                        <span className="mt-[0.45em] h-3.5 w-3.5 shrink-0 rounded-full bg-[#2B7339] dark:bg-[#7BC47F]" aria-hidden="true" />
                                        <span>{p}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-6 text-gray-700 dark:text-gray-300">
                                Read the full{' '}
                                <Link href="/goodsprout/privacy" className="font-semibold text-[#2B7339] underline underline-offset-2 dark:text-[#7BC47F]">
                                    privacy policy
                                </Link>
                                .
                            </p>
                        </div>
                    </section>
                </ScrollAnimation>

                {/* Tech */}
                <ScrollAnimation animation="fadeInUp">
                    <section id="tech" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14">
                        <div className="mx-auto mb-10 max-w-2xl text-center">
                            <p className="text-sm font-semibold uppercase tracking-widest text-pink-800 dark:text-pink-300">Under the hood</p>
                            <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">How I built Goodsprout</h2>
                            <p className="mt-4 text-gray-600 dark:text-gray-300">
                                Offline-first, with privacy built into the architecture rather than promised in a policy.
                            </p>
                        </div>
                        <div className="grid gap-5 md:grid-cols-2">
                            {stack.map((g) => (
                                <div key={g.group} className="rounded-2xl border border-white/60 bg-white/70 p-6 shadow-sm dark:border-gray-700/60 dark:bg-gray-800/60">
                                    <h3 className="text-sm font-semibold uppercase tracking-widest text-purple-700 dark:text-purple-400">{g.group}</h3>
                                    <ul className="mt-4 space-y-3">
                                        {g.items.map((t) => (
                                            <li key={t.name} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                                                <span className="shrink-0 font-bold text-gray-900 dark:text-white sm:w-48">{t.name}</span>
                                                <span className="text-gray-600 dark:text-gray-300">{t.note}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                </ScrollAnimation>

                <CtaBanner
                    title="Want an app like Goodsprout?"
                    body="I design and build mobile apps, from the idea to the store listing. Let’s talk about yours, free."
                />

                <div className="mx-auto max-w-3xl px-4 pb-12 text-center text-gray-600 dark:text-gray-400">
                    <p>Goodsprout supports wellbeing. It is not medical care. If you are in crisis, call or text 988 (Canada and US) or call 911.</p>
                    <p className="mt-3">
                        <Link href="/goodsprout/privacy" className="underline-offset-2 hover:text-pink-600 hover:underline">Privacy policy</Link>
                        {' · '}
                        <Link href="/goodsprout/terms" className="underline-offset-2 hover:text-pink-600 hover:underline">Terms of service</Link>
                    </p>
                </div>
            </main>
            <Footer />
        </>
    );
}
