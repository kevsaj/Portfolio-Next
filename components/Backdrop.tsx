import { useEffect, useRef } from 'react';

/**
 * The site's living background: slow-drifting colour fields in the studio palette
 * (machine amber, steel blue, signal green) over a faint blueprint grid, plus a soft
 * light that follows the pointer. Purely decorative and fixed behind everything.
 *
 * Motion is CSS transforms only (cheap to animate). With prefers-reduced-motion the
 * fields stay still and the pointer light is off.
 */
export default function Backdrop() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const fine = window.matchMedia('(pointer: fine)').matches;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!fine || still) return;

        let frame = 0;
        const onMove = (e: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                el.style.setProperty('--mx', `${e.clientX}px`);
                el.style.setProperty('--my', `${e.clientY}px`);
                el.dataset.pointer = 'on';
            });
        };
        const onLeave = () => { el.dataset.pointer = 'off'; };
        window.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return (
        <div ref={ref} className="backdrop" aria-hidden="true" data-pointer="off">
            <span className="backdrop-field backdrop-field--amber" />
            <span className="backdrop-field backdrop-field--steel" />
            <span className="backdrop-field backdrop-field--go" />
            <span className="backdrop-field backdrop-field--dusk" />
            <span className="backdrop-grid" />
            <span className="backdrop-light" />
        </div>
    );
}
