import { useEffect, useState } from 'react';
import Card, { CardHeader } from '../core/Card';
import { Wifi } from 'lucide-react';

export default function SignalPanel() {
    const [signalStrength, setSignalStrength] = useState(87);

    useEffect(() => {
        const timer = setInterval(() => {
            setSignalStrength((prev) => Math.max(60, Math.min(100, prev + (Math.random() - 0.5) * 8)));
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<Wifi className="w-3 h-3" />} title="SIGNAL" />
                <div className="flex items-end justify-center gap-0.5 h-12 mb-1">
                    {[...Array(10)].map((_, i) => (
                        <div
                            key={i}
                            className={`w-2 rounded-t transition-all duration-500 ${i < Math.floor(signalStrength / 10) ? 'bg-amber-500/70' : 'bg-amber-950/50'}`}
                            style={{ height: `${(i + 1) * 5}px` }}
                        />
                    ))}
                </div>
                <div className="text-center text-sm font-bold text-amber-400/90">{Math.round(signalStrength)}%</div>
            </div>
        </Card>
    );
}
