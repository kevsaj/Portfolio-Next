type Service = { title: string; body: string };

const groups: { name: string; intro: string; items: Service[] }[] = [
    {
        name: 'Build',
        intro: 'The things people see and use.',
        items: [
            { title: 'Website design & development', body: 'Fast, mobile-friendly sites for businesses, portfolios and events, built to be easy to update.' },
            { title: 'Web & mobile app development', body: 'Custom apps with logins, dashboards and payments, from first prototype to launch.' },
            { title: 'Shopify & e-commerce stores', body: 'Store setup, themes, product imports and integrations so you can start selling online.' },
            { title: 'Game development & interactive', body: 'Browser games, 3D and interactive experiences that get people to stay and play.' },
            { title: 'Desktop software & GUIs', body: 'Internal tools, Python desktop apps and machine HMIs that turn a manual process into a button click.' },
        ],
    },
    {
        name: 'Connect',
        intro: 'The plumbing that makes it work.',
        items: [
            { title: 'API development & integrations', body: 'REST APIs and connections between the tools you already use, so data moves on its own.' },
            { title: 'Database design & migration', body: 'Design, clean-up and migration for PostgreSQL, MongoDB and more, built to grow with you.' },
            { title: 'Automation & scripting', body: 'Scripts and bots for data entry, scraping and repetitive tasks that eat up your week.' },
        ],
    },
    {
        name: 'Understand',
        intro: 'Making sense of the numbers.',
        items: [
            { title: 'Reports & dashboards', body: 'Power BI and custom dashboards that show what is happening in your business at a glance.' },
            { title: 'Data analysis', body: 'Turn spreadsheets and raw data into clear answers, forecasts and next steps.' },
        ],
    },
    {
        name: 'Grow',
        intro: 'Getting found once it’s live.',
        items: [
            { title: 'Branding & design', body: 'Logos, colours, UI design and a consistent look across your site and socials.' },
            { title: 'SEO & online presence', body: 'SEO, Google Business, analytics and social setup so the right people actually find you.' },
        ],
    },
];

/** Flat list, used for the JSON-LD offer catalog on the homepage. */
export const services: Service[] = groups.flatMap((g) => g.items);

export default function Services() {
    return (
        <section id="services" aria-labelledby="services-title" className="mx-auto max-w-6xl px-4 py-20">
            <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
                <h2 id="services-title" className="font-wide text-3xl font-extrabold text-k-ink md:text-5xl">If it lives online, I can build it</h2>
                <p className="max-w-xl text-lg text-k-muted">
                    Pick one thing or mix and match. Most projects touch a few of these, and you deal with one person for all of it.
                </p>
            </div>
            <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {groups.map((g) => (
                    <section key={g.name} aria-labelledby={`group-${g.name}`} className="border-t-[3px] border-k-ink pt-5">
                        <h3 id={`group-${g.name}`} className="font-wide text-2xl font-extrabold text-k-ink">{g.name}</h3>
                        <p className="mt-1 text-k-muted">{g.intro}</p>
                        <ul className="mt-6 space-y-5">
                            {g.items.map((s) => (
                                <li key={s.title}>
                                    <p className="font-semibold text-k-ink">{s.title}</p>
                                    <p className="mt-1 text-[0.95rem] leading-relaxed text-k-muted">{s.body}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
            <p className="mt-14 text-lg text-k-ink">
                Don&apos;t see it here?{' '}
                <a href="#contact" className="font-semibold underline decoration-k-amber decoration-2 underline-offset-4 hover:decoration-4">Ask anyway</a>. The answer is usually yes.
            </p>
        </section>
    );
}
