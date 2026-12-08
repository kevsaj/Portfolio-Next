import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

type Service = { title: string; short: string; body: string; icon: string };

/** Line icons drawn on a 24px grid, in the same stroke style as the rest of the site. */
const icons: Record<string, ReactNode> = {
    browser: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></>,
    phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    gamepad: <><path d="M7 8h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L14.5 13h-5l-1.1 1.8A3 3 0 0 1 3 13v-1a4 4 0 0 1 4-4Z" /><path d="M8 10.5v3M6.5 12h3M16 11h.01M17.5 12.5h.01" /></>,
    gauge: <><rect x="2.5" y="4" width="19" height="14" rx="2" /><path d="M8 20.5h8M7 14a5 5 0 0 1 10 0" /><path d="m12 14 2.5-3" /></>,
    plug: <><path d="M9 3v4M15 3v4M7 7h10v3a5 5 0 0 1-10 0V7ZM12 15v6" /></>,
    database: <><ellipse cx="12" cy="5.5" rx="7" ry="2.5" /><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></>,
    gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M4.2 5.6l2.1 2.1M17.7 16.3l2.1 2.1M2.5 12h3M18.5 12h3M4.2 18.4l2.1-2.1M17.7 7.7l2.1-2.1" /></>,
    chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></>,
    search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5M8.5 11h5M11 8.5v5" /></>,
    palette: <><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.2-1.8-.5-1.1.2-2.2 1.4-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10Z" /><path d="M7.5 11h.01M10 7h.01M14.5 7h.01" /></>,
    megaphone: <><path d="M3 10v4l11 5V5L3 10Z" /><path d="M14 9a3 3 0 0 1 0 6M6 14.5 7.5 20h3l-1.2-4.2" /></>,
};

const groups: { name: string; intro: string; items: Service[] }[] = [
    {
        name: 'Build',
        intro: 'The things people see and use.',
        items: [
            { icon: 'browser', title: 'Websites', short: 'Fast, mobile-friendly sites you can update yourself.', body: 'Fast, mobile-friendly sites for businesses, portfolios and events, built to be easy to update.' },
            { icon: 'phone', title: 'Web & mobile apps', short: 'Logins, dashboards and payments, from prototype to launch.', body: 'Custom apps with logins, dashboards and payments, from first prototype to launch.' },
            { icon: 'bag', title: 'Shopify & online stores', short: 'Store setup, themes and product imports so you can start selling.', body: 'Store setup, themes, product imports and integrations so you can start selling online.' },
            { icon: 'gamepad', title: 'Games & interactive', short: 'Browser and mobile games that people stay and play.', body: 'Browser games, 3D and interactive experiences that get people to stay and play.' },
            { icon: 'gauge', title: 'Desktop software & GUIs', short: 'Internal tools and machine screens that turn a chore into one click.', body: 'Internal tools, Python desktop apps and machine HMIs that turn a manual process into a button click.' },
        ],
    },
    {
        name: 'Connect',
        intro: 'The plumbing that makes it work.',
        items: [
            { icon: 'plug', title: 'APIs & integrations', short: 'Connect the tools you already use so data moves on its own.', body: 'REST APIs and connections between the tools you already use, so data moves on its own.' },
            { icon: 'database', title: 'Databases', short: 'Design, clean-up and migration for PostgreSQL, MongoDB and more.', body: 'Design, clean-up and migration for PostgreSQL, MongoDB and more, built to grow with you.' },
            { icon: 'gear', title: 'Automation & scripts', short: 'Bots and scripts for the repetitive jobs that eat your week.', body: 'Scripts and bots for data entry, scraping and repetitive tasks that eat up your week.' },
        ],
    },
    {
        name: 'Understand',
        intro: 'Making sense of the numbers.',
        items: [
            { icon: 'chart', title: 'Reports & dashboards', short: 'Power BI and custom dashboards that show the business at a glance.', body: 'Power BI and custom dashboards that show what is happening in your business at a glance.' },
            { icon: 'search', title: 'Data analysis', short: 'Turn spreadsheets and raw data into clear answers and forecasts.', body: 'Turn spreadsheets and raw data into clear answers, forecasts and next steps.' },
        ],
    },
    {
        name: 'Grow',
        intro: 'Getting found once it’s live.',
        items: [
            { icon: 'palette', title: 'Branding & design', short: 'Logos, colours and UI design that look right everywhere.', body: 'Logos, colours, UI design and a consistent look across your site and socials.' },
            { icon: 'megaphone', title: 'SEO & online presence', short: 'Google Business, SEO and analytics so the right people find you.', body: 'SEO, Google Business, analytics and social setup so the right people actually find you.' },
        ],
    },
];

/** Flat list, used for the JSON-LD offer catalog on the homepage. */
export const services: { title: string; body: string }[] = groups.flatMap((g) => g.items.map(({ title, body }) => ({ title, body })));

function Icon({ name }: { name: string }) {
    return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {icons[name]}
        </svg>
    );
}

export default function Services() {
    const [active, setActive] = useState(0);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);
    const group = groups[active];

    // Arrow keys move between tabs (WAI-ARIA tabs pattern); Home/End jump to the ends.
    const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
        const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
        let next: number | null = null;
        if (e.key in keys) next = (active + keys[e.key] + groups.length) % groups.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = groups.length - 1;
        if (next === null) return;
        e.preventDefault();
        setActive(next);
        tabs.current[next]?.focus();
    };

    return (
        <section id="services" aria-labelledby="services-title" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
            <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
                <h2 id="services-title" className="font-wide text-3xl font-extrabold text-k-ink md:text-5xl">If it lives online, I can build it</h2>
                <p className="max-w-xl text-lg text-k-muted">
                    Pick one thing or mix and match. Most projects touch a few of these, and you deal with one person for all of it.
                </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-[17rem_1fr]">
                <div role="tablist" aria-label="Kinds of work" aria-orientation="vertical" className="grid grid-cols-2 gap-2 lg:flex lg:flex-col">
                    {groups.map((g, i) => {
                        const selected = i === active;
                        return (
                            <button
                                key={g.name}
                                ref={(el) => { tabs.current[i] = el; }}
                                type="button"
                                role="tab"
                                id={`svc-tab-${i}`}
                                aria-selected={selected}
                                aria-controls="svc-panel"
                                tabIndex={selected ? 0 : -1}
                                onClick={() => setActive(i)}
                                onKeyDown={onKeyDown}
                                className={`group relative flex flex-col items-start rounded-xl border px-4 py-3 text-left transition-colors lg:px-5 lg:py-4 ${selected ? 'border-transparent bg-k-panel text-k-onpanel shadow-lg' : 'border-k-line bg-k-surface/60 text-k-ink hover:border-k-ink/40 hover:bg-k-surface'}`}
                            >
                                <span className={`absolute inset-y-3 left-0 w-1 rounded-r ${selected ? 'bg-k-amber' : 'bg-transparent'}`} aria-hidden="true" />
                                <span className="flex w-full items-baseline justify-between gap-3">
                                    <span className="font-wide text-lg font-extrabold sm:text-xl">{g.name}</span>
                                    <span className={`text-sm ${selected ? 'text-k-onpanel/70' : 'text-k-muted'}`}>{g.items.length}</span>
                                </span>
                                <span className={`mt-0.5 hidden text-sm sm:block ${selected ? 'text-k-onpanel/75' : 'text-k-muted'}`}>{g.intro}</span>
                            </button>
                        );
                    })}
                </div>

                <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${active}`} tabIndex={0} className="rounded-2xl border border-k-line bg-k-surface/70 p-4 backdrop-blur-sm sm:p-6">
                    <ul key={group.name} className="svc-enter grid gap-3 sm:grid-cols-2">
                        {group.items.map((s, i) => (
                            <li
                                key={s.title}
                                style={{ animationDelay: `${i * 45}ms` }}
                                className="flex gap-4 rounded-xl border border-k-line/70 bg-k-bg/60 p-4 transition-colors hover:border-k-amber/70"
                            >
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-k-panel text-k-amber">
                                    <Icon name={s.icon} />
                                </span>
                                <span>
                                    <span className="block font-semibold text-k-ink">{s.title}</span>
                                    <span className="mt-1 block text-[0.95rem] leading-snug text-k-muted">{s.short}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-k-ink">
                        Don’t see it here?{' '}
                        <a href="#contact" className="font-semibold underline decoration-k-amber decoration-2 underline-offset-4 hover:decoration-4">Ask anyway</a>. The answer is usually yes.
                    </p>
                </div>
            </div>
        </section>
    );
}
