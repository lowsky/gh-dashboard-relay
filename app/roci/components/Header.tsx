'use client';
import { useState, useEffect } from 'react';

function formatTime(date: Date) {
    return date.toLocaleTimeString('en-US', { hour12: false });
}
function formatDate(date: Date) {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
}

interface HeaderProps {
    title?: string;
    sub?: string | React.ReactNode;
}

export default function Header({
    title = 'Rocinante',
    sub = 'REGISTRY: MCRN-287451 // MERGE CONTROL',
}: HeaderProps = {}) {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <header className="flex items-center justify-between mb-4 border-b border-amber-800/40 pb-3 px-2">
            <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(0,255,0,0.6)]" />
                <div>
                    <h1 className="text-sm md:text-lg font-bold tracking-[0.3em] text-amber-200/90 uppercase">
                        {title}
                    </h1>
                    <div className="text-[10px] text-amber-600/60 tracking-widest">{sub}</div>
                </div>
            </div>
            <div className="text-right">
                <div className="text-xl md:text-2xl font-bold text-amber-200/90">{formatTime(time)}</div>
                <div className="text-[10px] text-amber-600/60 tracking-wider">{formatDate(time)}</div>
            </div>
        </header>
    );
}
