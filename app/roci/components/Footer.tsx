'use client';
import { useMemo } from 'react';

interface FooterProps {
    transmissionCount: number;
}

export default function Footer({ transmissionCount }: FooterProps) {
    const metrics = useMemo(
        () => ({
            md: (Math.random() * 20 + 5).toFixed(1),
            ld: (Math.random() * 10 + 2).toFixed(0),
        }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [transmissionCount]
    );

    return (
        <footer className="mt-4 pt-3 border-t border-amber-900/30 text-[10px] text-amber-700/60 flex flex-wrap justify-between gap-2 px-2">
            <span>SYS: OPERATIONAL | BURN: 0.0g</span>
            <span>CYCLE: 248.7 | {transmissionCount} TRANSMISSIONS</span>
            <span>
                M/D: {metrics.md} AU | L/D: {metrics.ld} DAYS
            </span>
        </footer>
    );
}
