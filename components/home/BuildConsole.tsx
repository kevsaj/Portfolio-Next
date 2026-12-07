import { useState } from 'react';

/**
 * The homepage's interactive piece: a small control panel where visitors flip switches
 * for the parts of their project and watch a wiring diagram connect them. "Send this to
 * Kevin" passes the picks to the contact form (Contact listens for `kis:prefill`).
 *
 * Accessibility: the switches are real buttons with role="switch"; the diagram is
 * decorative (aria-hidden) and the same information is in the live text readout.
 */

type Part = {
    id: string;
    label: string;
    short: string;
    detail: string;
    /** Position on the diagram, in a 480 x 300 viewBox. */
    x: number;
    y: number;
};

export const PARTS: Part[] = [
    { id: 'website', label: 'Website', short: 'Website', detail: 'Fast pages you can edit yourself, set up so Google can find them.', x: 70, y: 52 },
    { id: 'app', label: 'Web or mobile app', short: 'App', detail: 'Accounts, logins and the screens your customers use every day.', x: 190, y: 34 },
    { id: 'store', label: 'Online store', short: 'Store', detail: 'Shopify or a custom checkout, with products, payments and shipping.', x: 310, y: 34 },
    { id: 'game', label: 'Game', short: 'Game', detail: 'Browser or mobile games people come back to, like LoopBot.', x: 420, y: 60 },
    { id: 'gui', label: 'Desktop or machine GUI', short: 'GUI', detail: 'Internal tools and operator screens, the kind I build at my day job.', x: 438, y: 168 },
    { id: 'dashboard', label: 'Dashboard', short: 'Dashboard', detail: 'Charts and reports that show how the business is doing at a glance.', x: 44, y: 166 },
    { id: 'api', label: 'API', short: 'API', detail: 'One clean API so your site, app and other tools share the same data.', x: 120, y: 258 },
    { id: 'database', label: 'Database', short: 'Database', detail: 'A proper home for your data instead of scattered spreadsheets.', x: 250, y: 272 },
    { id: 'automation', label: 'Automation', short: 'Automation', detail: 'Scripts that do the repetitive jobs for you, on a schedule.', x: 380, y: 258 },
];

/** Parts that talk to each other directly; drawn as extra wires when both are on. */
const LINKS: [string, string][] = [
    ['app', 'api'],
    ['website', 'api'],
    ['game', 'api'],
    ['gui', 'api'],
    ['api', 'database'],
    ['store', 'database'],
    ['dashboard', 'database'],
    ['automation', 'database'],
    ['automation', 'api'],
];

const HUB = { x: 250, y: 150 };
const byId = Object.fromEntries(PARTS.map((p) => [p.id, p]));

export default function BuildConsole() {
    const [on, setOn] = useState<string[]>(['website', 'app', 'api', 'database']);
    const toggle = (id: string) => setOn((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
    const selected = PARTS.filter((p) => on.includes(p.id));

    const send = () => {
        window.dispatchEvent(new CustomEvent('kis:prefill', { detail: selected.map((p) => p.label) }));
        const contact = document.getElementById('contact');
        contact?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        // Move focus to the form so keyboard and screen reader users land where the picks went.
        window.setTimeout(() => document.getElementById('message')?.focus({ preventScroll: true }), 400);
    };

    return (
        <div className="overflow-hidden rounded-2xl bg-k-panel text-k-onpanel shadow-[0_24px_60px_-30px_rgba(18,26,43,0.6)] ring-1 ring-black/5">
            <div className="flex items-center justify-between gap-3 border-b border-k-onpanel/10 px-5 py-3">
                <h2 id="builder-title" className="font-wide text-base font-bold">Project builder</h2>
                <p className="flex items-center gap-2 text-sm text-k-onpanel/75">
                    <span className="h-2.5 w-2.5 rounded-full bg-k-go shadow-[0_0_10px_rgb(var(--k-go))]" aria-hidden="true" />
                    Flip a switch to try it
                </p>
            </div>

            {/* Wiring diagram (decorative; the readout below says the same thing in words). */}
            <div className="blueprint relative border-b border-k-onpanel/10">
                <svg viewBox="0 0 480 300" className="block h-auto w-full" aria-hidden="true">
                    {LINKS.filter(([a, b]) => on.includes(a) && on.includes(b)).map(([a, b]) => (
                        <path
                            key={`${a}-${b}`}
                            d={`M${byId[a].x} ${byId[a].y} Q ${(byId[a].x + byId[b].x) / 2 + (HUB.x - (byId[a].x + byId[b].x) / 2) * 0.35} ${(byId[a].y + byId[b].y) / 2 + (HUB.y - (byId[a].y + byId[b].y) / 2) * 0.35} ${byId[b].x} ${byId[b].y}`}
                            fill="none"
                            stroke="rgb(var(--k-amber))"
                            strokeOpacity="0.55"
                            strokeWidth="1.5"
                            strokeDasharray="4 5"
                            className="wire-flow"
                        />
                    ))}
                    {PARTS.map((p) => {
                        const active = on.includes(p.id);
                        return (
                            <line
                                key={`spoke-${p.id}`}
                                x1={HUB.x}
                                y1={HUB.y}
                                x2={p.x}
                                y2={p.y}
                                pathLength={1}
                                stroke={active ? 'rgb(var(--k-amber))' : 'rgb(var(--k-onpanel))'}
                                strokeOpacity={active ? 0.9 : 0.12}
                                strokeWidth={active ? 2.5 : 1}
                                strokeDasharray="1"
                                strokeDashoffset={active ? 0 : 1}
                                className="transition-[stroke-dashoffset,stroke-opacity] duration-500 ease-out-quart"
                            />
                        );
                    })}
                    <g>
                        <rect x={HUB.x - 62} y={HUB.y - 24} width="124" height="48" rx="10" fill="rgb(var(--k-panel))" stroke="rgb(var(--k-amber))" strokeWidth="2" />
                        <text x={HUB.x} y={HUB.y - 3} textAnchor="middle" fontSize="13" fontWeight="700" fill="rgb(var(--k-onpanel))">Your project</text>
                        <text x={HUB.x} y={HUB.y + 14} textAnchor="middle" fontSize="11" fill="rgb(var(--k-onpanel))" fillOpacity="0.7">
                            {selected.length === 0 ? 'nothing connected' : `${selected.length} part${selected.length === 1 ? '' : 's'} connected`}
                        </text>
                    </g>
                    {PARTS.map((p) => {
                        const active = on.includes(p.id);
                        const labelBelow = p.y < HUB.y;
                        return (
                            <g key={p.id} onClick={() => toggle(p.id)} className="cursor-pointer">
                                <circle cx={p.x} cy={p.y} r="16" fill="transparent" />
                                <circle
                                    cx={p.x}
                                    cy={p.y}
                                    r={active ? 9 : 6}
                                    fill={active ? 'rgb(var(--k-amber))' : 'rgb(var(--k-panel))'}
                                    stroke={active ? 'rgb(var(--k-amber))' : 'rgb(var(--k-onpanel))'}
                                    strokeOpacity={active ? 1 : 0.35}
                                    strokeWidth="1.5"
                                    className="transition-all duration-300 ease-out-quart"
                                />
                                <text
                                    x={p.x}
                                    y={labelBelow ? p.y + 26 : p.y - 16}
                                    textAnchor="middle"
                                    fontSize="12"
                                    fontWeight={active ? 700 : 500}
                                    fill="rgb(var(--k-onpanel))"
                                    fillOpacity={active ? 1 : 0.5}
                                >
                                    {p.short}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>

            <div className="p-5">
                <ul className="grid grid-cols-2 gap-2 lg:grid-cols-3" aria-labelledby="builder-title">
                    {PARTS.map((p) => {
                        const active = on.includes(p.id);
                        return (
                            <li key={p.id}>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={active}
                                    onClick={() => toggle(p.id)}
                                    className={`flex min-h-12 w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left text-sm sm:gap-3 sm:px-3 sm:text-[0.95rem] font-medium transition-colors ${active ? 'border-k-amber/70 bg-k-amber/10' : 'border-k-onpanel/15 hover:border-k-onpanel/35'}`}
                                >
                                    <span className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors ${active ? 'bg-k-amber' : 'bg-k-onpanel/20'}`} aria-hidden="true">
                                        <span className={`absolute h-[18px] w-[18px] rounded-full bg-white shadow transition-transform duration-200 ease-out-quart ${active ? 'translate-x-[19px]' : 'translate-x-[3px]'}`} />
                                    </span>
                                    {p.label}
                                </button>
                            </li>
                        );
                    })}
                </ul>

                <div className="mt-5 rounded-lg bg-k-onpanel/5 p-4" aria-live="polite">
                    {selected.length === 0 ? (
                        <p className="text-k-onpanel/80">Nothing switched on yet. Not sure what you need? That&apos;s what the free call is for.</p>
                    ) : (
                        <>
                            <p className="font-semibold">What you&apos;d get</p>
                            <ul className="mt-2 space-y-1.5 text-[0.95rem] text-k-onpanel/80">
                                {selected.map((p) => (
                                    <li key={p.id} className="flex gap-2">
                                        <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-k-amber" aria-hidden="true" />
                                        <span><span className="font-medium text-k-onpanel">{p.label}:</span> {p.detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={send}
                        disabled={selected.length === 0}
                        className="inline-flex min-h-12 items-center justify-center rounded-lg bg-k-amber px-6 font-semibold text-[#121A2B] transition-colors hover:bg-k-amber/85 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Send this to Kevin
                    </button>
                    <button
                        type="button"
                        onClick={() => setOn([])}
                        disabled={selected.length === 0}
                        className="inline-flex min-h-12 items-center justify-center rounded-lg px-4 font-medium text-k-onpanel/80 hover:bg-k-onpanel/10 hover:text-k-onpanel disabled:opacity-40"
                    >
                        Clear all
                    </button>
                </div>
            </div>
        </div>
    );
}
