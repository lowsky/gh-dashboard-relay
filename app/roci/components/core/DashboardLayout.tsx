import type { ReactNode } from 'react';

interface DashboardLayoutProps {
    header: ReactNode;
    leftSidebar: ReactNode;
    main: ReactNode;
    rightSidebar: ReactNode;
    footer: ReactNode;
}

export default function DashboardLayout({ header, leftSidebar, main, rightSidebar, footer }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-[#0a0e14] text-amber-100/90 font-mono overflow-hidden relative">
            {/* Scan lines overlay */}
            <div className="pointer-events-none fixed inset-0 z-50 opacity-5">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(200,170,120,0.02)_2px,rgba(200,170,120,0.02)_4px)]" />
            </div>
            {/* Vignette */}
            <div
                className="pointer-events-none fixed inset-0 z-40"
                style={{ background: 'radial-gradient(ellipse at center, transparent 0%, #000 70%)', opacity: 0.3 }}
            />

            <div className="relative z-10 p-3 md:p-4 flex flex-col min-h-screen">
                {header}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 flex-1">
                    <div className="lg:col-span-2 space-y-3">{leftSidebar}</div>
                    <div className="lg:col-span-8 space-y-3">{main}</div>
                    <div className="lg:col-span-2 space-y-3">{rightSidebar}</div>
                </div>

                {footer}
            </div>
        </div>
    );
}
