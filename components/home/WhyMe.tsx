import Link from 'next/link';

const reasons = [
    { title: 'Real engineering experience', body: 'Software developer at MacLean Engineering since 2021. I build HMIs (the screens operators use to monitor and control heavy machines), plus full-stack apps, APIs, 3D data tools and Azure deployments.' },
    { title: 'Business and data sense', body: 'A background in financial advisory at Deloitte and a Master of Data Science in progress, so the numbers matter as much as the code.' },
    { title: 'One person, whole picture', body: 'Design, code, data and marketing under one roof. No hand-offs, and you always know who to call.' },
];

export default function WhyMe() {
    return (
        <section aria-labelledby="why-title" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
            <div className="grid items-start gap-12 md:grid-cols-[1fr_1.4fr]">
                <div>
                    <h2 id="why-title" className="font-wide text-3xl font-extrabold text-k-ink md:text-5xl">Built by someone who does this every day</h2>
                    <p className="mt-5 text-lg text-k-muted">
                        I’m not an agency with layers of account managers. You work directly with me, the person writing your code.
                    </p>
                    <p className="mt-6 flex flex-col gap-2">
                        <Link href="/about" className="font-semibold text-k-ink underline decoration-k-amber decoration-2 underline-offset-4 hover:decoration-4">Read my background</Link>
                        <span className="text-k-muted">
                            Hiring an engineer?{' '}
                            <Link href="/about" className="font-semibold text-k-ink underline decoration-k-line decoration-2 underline-offset-4 hover:decoration-k-amber">See my experience and résumé</Link>
                        </span>
                    </p>
                </div>
                <ul className="divide-y divide-k-line border-y border-k-line">
                    {reasons.map((r) => (
                        <li key={r.title} className="py-6">
                            <h3 className="text-xl font-bold text-k-ink">{r.title}</h3>
                            <p className="mt-2 leading-relaxed text-k-muted">{r.body}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
