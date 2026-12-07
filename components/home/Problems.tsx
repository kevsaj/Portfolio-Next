const problems = [
    { q: 'My website is old, slow or doesn’t work on phones.', a: 'I’ll rebuild it on a modern stack that loads fast and that you can update yourself.' },
    { q: 'I want to sell online but don’t know where to start.', a: 'We’ll set up a Shopify or custom store, payments and shipping, and get your first products live.' },
    { q: 'My business runs on messy spreadsheets.', a: 'I’ll move it into a proper database with a simple app or dashboard on top.' },
    { q: 'I have an app idea but no technical team.', a: 'We’ll scope a first version together, then I design, build and launch it.' },
    { q: 'Nobody can find me on Google.', a: 'I’ll fix the SEO basics, set up Google Business and analytics, and show you what’s working.' },
    { q: 'I do the same boring task every day.', a: 'If a computer can do it, I can probably automate it and give you those hours back.' },
];

export default function Problems() {
    return (
        <section aria-labelledby="problems-title" className="mx-auto max-w-6xl px-4 py-12">
            <div className="rounded-2xl bg-k-panel p-8 text-k-onpanel md:p-12">
                <h2 id="problems-title" className="font-wide max-w-2xl text-3xl font-extrabold md:text-4xl">Sound familiar?</h2>
                <p className="mt-3 max-w-2xl text-lg text-k-onpanel/75">These are the things people usually come to me with, and what we do about them.</p>
                <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
                    {problems.map((p) => (
                        <div key={p.q} className="border-l-2 border-k-amber/70 pl-5">
                            <dt className="text-lg font-semibold">“{p.q}”</dt>
                            <dd className="mt-2 text-k-onpanel/75">{p.a}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
