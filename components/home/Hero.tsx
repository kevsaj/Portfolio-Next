import Link from 'next/link';
import Image from 'next/image';
import { BOOKING_URL } from '../../utils/site';
import BuildConsole from './BuildConsole';

export default function Hero() {
    return (
        <section id="top" className="mx-auto max-w-6xl px-4 pb-16 pt-12 md:pt-20">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
                <div className="lg:pt-6">
                    <div className="flex items-center gap-3">
                        <Image src="/self.png" alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover ring-2 ring-k-amber" priority />
                        <p className="text-k-muted">
                            <span className="block font-semibold text-k-ink">Kevin Sajan</span>
                            Software developer in Toronto
                        </p>
                    </div>
                    <h1 className="font-wide mt-8 text-[2.6rem] font-extrabold leading-[1.02] text-k-ink sm:text-6xl">
                        Pick the parts. I&apos;ll build the whole thing.
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-k-muted">
                        Websites, apps, online stores, games, APIs, databases, dashboards, and the screens operators use to run heavy machines.
                        I design and build them myself, start to finish, and explain everything in plain English.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-k-ink px-6 font-semibold text-k-bg transition-colors hover:bg-k-ink/85">
                            Book a free consult
                        </a>
                        <Link href="/#work" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-k-ink/25 px-6 font-semibold text-k-ink transition-colors hover:border-k-ink/60">
                            See what I&apos;ve built
                        </Link>
                    </div>
                    <p className="mt-8 max-w-md border-l-[3px] border-k-amber pl-4 text-k-muted">
                        One person, the whole project. No account managers, no hand-offs, and the first conversation is free.
                    </p>
                </div>
                <BuildConsole />
            </div>
        </section>
    );
}
