import Card, { CardHeader } from './core/Card';
import { SatelliteDish } from 'lucide-react';

interface ErrorPanelProps {
    message: string;
    /** Where the back link points to. */
    backHref: string;
    backLabel?: string;
}

/** Rosi-themed "something went wrong" panel (404s, rate limits, …). */
export default function ErrorPanel({ message, backHref, backLabel = 'BACK TO SQUADRON' }: ErrorPanelProps) {
    return (
        <div className="roci-root flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <div className="p-4 space-y-3">
                    <CardHeader icon={<SatelliteDish className="w-3 h-3" />} title="SIGNAL LOST" />
                    <p className="text-xs text-amber-300/80">{message}</p>
                    <a
                        href={backHref}
                        className="inline-block bg-amber-900/30 border border-amber-900/50 rounded px-3 py-2 text-[10px] font-bold tracking-wider text-amber-300/90 hover:bg-amber-900/50 transition-all">
                        {backLabel}
                    </a>
                </div>
            </Card>
        </div>
    );
}
