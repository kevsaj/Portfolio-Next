const steps = [
    { title: 'Free chat', body: 'Tell me what you need or where you’re stuck. No jargon and no obligation.' },
    { title: 'Plan & quote', body: 'I map out what to build, how long it takes and what it costs, before any work starts.' },
    { title: 'Build together', body: 'You see progress early and often, and your feedback shapes every step.' },
    { title: 'Launch & support', body: 'I launch it, show you how it works, and stick around for updates and fixes.' },
];

export default function Process() {
    return (
        <section id="process" aria-labelledby="process-title" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
            <h2 id="process-title" className="font-wide text-3xl font-extrabold text-k-ink md:text-5xl">From idea to launch</h2>
            <p className="mt-4 max-w-xl text-lg text-k-muted">Four steps, and you always know which one we’re on.</p>
            <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
                {/* The track that joins the steps: vertical on phones, horizontal on wider screens. */}
                <span className="absolute bottom-4 left-[19px] top-4 w-[3px] bg-k-line md:bottom-auto md:left-5 md:right-5 md:top-[19px] md:h-[3px] md:w-auto" aria-hidden="true" />
                {steps.map((s, i) => (
                    <li key={s.title} className="relative flex gap-5 md:block">
                        <span className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] font-bold ${i === 0 ? 'border-k-amber bg-k-amber text-[#121A2B]' : 'border-k-ink bg-k-bg text-k-ink'}`}>
                            {i + 1}
                        </span>
                        <div className="md:mt-5">
                            <h3 className="text-xl font-bold text-k-ink">{s.title}</h3>
                            <p className="mt-2 text-k-muted">{s.body}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
