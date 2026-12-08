const education = [
    { school: 'University of Pittsburgh, School of Computing and Information', credential: 'Master of Data Science (in progress)', detail: 'Data modelling and warehousing, AI in data management', years: '2025 – 2027' },
    { school: 'University of Toronto School of Continuing Studies', credential: 'Full Stack Web Development Certificate (Coding Boot Camp)', years: '2020 – 2021' },
    { school: 'University of Toronto', credential: 'HBSc, Biological and Environmental Sciences', years: '2014 – 2018' },
];

const certifications = [
    'Microsoft AZ-104: Azure Administrator',
    'Microsoft MS-102: Microsoft 365 Administrator',
    'Udacity: Android Basics Nanodegree by Google',
    'Coursera: Google IT Support Professional Certificate',
    'LinkedIn Learning / Microsoft Press: Complete Guide to Power BI for Data Analysts',
];

export default function Education() {
    return (
        <section id="education" className="mx-auto max-w-5xl px-4 py-12">
            <h2 className="mb-8 font-wide text-3xl font-extrabold text-k-ink md:text-4xl">Education & certifications</h2>
            <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
                <ul className="space-y-4">
                    {education.map((e) => (
                        <li key={e.school} className="rounded-2xl border border-k-line bg-k-surface/70 p-5">
                            <div className="flex flex-col justify-between gap-1 sm:flex-row">
                                <p className="font-bold text-k-ink">{e.credential}</p>
                                <p className="text-sm text-k-muted">{e.years}</p>
                            </div>
                            <p className="text-sm text-k-amberink">{e.school}</p>
                            {e.detail && <p className="mt-1 text-sm text-k-muted">{e.detail}</p>}
                        </li>
                    ))}
                </ul>
                <div className="rounded-2xl border border-k-line bg-k-surface/70 p-5">
                    <h3 className="mb-3 font-bold text-k-ink">Certifications</h3>
                    <ul className="space-y-2 text-sm text-k-ink/85">
                        {certifications.map((c) => (
                            <li key={c} className="flex items-start">
                                <span className="mr-3 mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-k-amber" aria-hidden="true" />
                                <span>{c}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
