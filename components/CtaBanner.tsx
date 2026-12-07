import Link from 'next/link';
import { BOOKING_URL } from '../utils/site';

interface CtaBannerProps {
    title?: string;
    body?: string;
}

export default function CtaBanner({
    title = 'Ready to get unstuck?',
    body = 'Tell me what you’re working on. I’ll reply within a day with ideas and next steps, free.',
}: CtaBannerProps) {
    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <div className="grid items-center gap-6 rounded-2xl bg-k-panel p-8 text-k-onpanel md:grid-cols-[1fr_auto] md:p-10">
                <div>
                    <h2 className="font-wide text-2xl font-bold md:text-3xl">{title}</h2>
                    <p className="mt-2 max-w-2xl text-k-onpanel/80">{body}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-k-amber px-6 font-semibold text-[#121A2B] transition-colors hover:bg-k-amber/85">
                        Book a free call
                    </a>
                    <Link href="/#contact" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-k-onpanel/40 px-6 font-semibold transition-colors hover:bg-k-onpanel/10">
                        Send a message
                    </Link>
                </div>
            </div>
        </section>
    );
}
