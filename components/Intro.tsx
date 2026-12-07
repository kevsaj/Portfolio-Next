import Image from 'next/image';
import Link from 'next/link';
import { CONTACT_EMAIL } from '../utils/site';

function Intro() {
    return (
        <section id="intro" className="mx-auto max-w-5xl px-4 pb-8 pt-12 md:pt-16">
            <div className="flex flex-col gap-10 md:flex-row md:items-start">
                <Image
                    src="/self.png"
                    alt="Kevin Sajan"
                    width={176}
                    height={176}
                    className="h-36 w-36 shrink-0 rounded-2xl object-cover ring-4 ring-k-amber md:h-44 md:w-44"
                    priority
                />
                <div>
                    <p className="inline-flex items-center gap-2 rounded-full border border-k-go/40 bg-k-go/10 px-3 py-1 text-sm font-medium text-k-ink">
                        <span className="h-2 w-2 rounded-full bg-k-go" aria-hidden="true" />
                        Open to software engineering roles
                    </p>
                    <h1 className="font-wide mt-4 text-4xl font-extrabold leading-tight text-k-ink md:text-5xl">Hi, I&apos;m Kevin Sajan</h1>
                    <p className="mt-2 text-lg text-k-muted">Software developer for machine HMIs and full-stack apps. Greater Toronto Area, on-site, hybrid or remote.</p>
                    <div className="mt-6 space-y-4 text-k-ink/85">
                        <p>
                            I build the screens people use to run heavy machines. At MacLean Engineering I develop operator HMIs
                            (human-machine interfaces) for underground mining equipment: in-cab displays written in C++ and Qt/QML that
                            talk to the machine&apos;s controller, and Python software on rugged tablets for running machines by remote control.
                        </p>
                        <p>
                            I&apos;m just as comfortable on the web. I&apos;ve built React front ends, Node and PostgreSQL APIs and Azure
                            deployments at work, and on my own time I&apos;ve designed, built and shipped two products end to end:{' '}
                            <Link href="/goodsprout" className="font-semibold text-k-ink underline decoration-k-amber decoration-2 underline-offset-4 hover:decoration-4">Goodsprout</Link>, an Android app, and{' '}
                            <Link href="/loopbot" className="font-semibold text-k-ink underline decoration-k-amber decoration-2 underline-offset-4 hover:decoration-4">LoopBot</Link>, a coding puzzle game.
                        </p>
                        <p>
                            Before software I worked in financial advisory and tax at Deloitte, where I started automating my own paperwork
                            and never stopped. I&apos;m also completing a Master of Data Science at the University of Pittsburgh.
                        </p>
                    </div>
                    <dl className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                        {[
                            ['5+ years', 'building software professionally'],
                            ['5 HMIs', 'worked on across machine lines'],
                            ['4 to 12', 'developers on my team as it grew'],
                            ['2 products', 'shipped on my own'],
                        ].map(([k, v]) => (
                            <div key={k} className="border-l-[3px] border-k-amber pl-3">
                                <dt className="font-wide text-xl font-extrabold text-k-ink">{k}</dt>
                                <dd className="text-k-muted">{v}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href="/Kevin Sajan Resume.pdf" download="Kevin Sajan Resume.pdf" className="inline-flex min-h-11 items-center rounded-lg bg-k-ink px-5 font-semibold text-k-bg hover:bg-k-ink/85">
                            Download résumé (PDF)
                        </a>
                        <a href="https://www.linkedin.com/in/kevin-sajan/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg border border-k-ink/25 px-5 font-semibold text-k-ink hover:border-k-ink">
                            LinkedIn
                        </a>
                        <a href="https://github.com/kevsaj" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg border border-k-ink/25 px-5 font-semibold text-k-ink hover:border-k-ink">
                            GitHub
                        </a>
                        <Link href="/hmi" className="inline-flex min-h-11 items-center rounded-lg border border-k-ink/25 px-5 font-semibold text-k-ink hover:border-k-ink">
                            HMI case study
                        </Link>
                        <a href={`mailto:${CONTACT_EMAIL}?subject=Software%20role`} className="inline-flex min-h-11 items-center rounded-lg border border-k-ink/25 px-5 font-semibold text-k-ink hover:border-k-ink">
                            Email me
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Intro;
