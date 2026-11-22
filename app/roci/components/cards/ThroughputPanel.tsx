'use client';
import { useMemo, useState } from 'react';
import Card, { CardHeader } from '../core/Card';
import { Gauge } from 'lucide-react';

interface ThroughputPanelProps {
    /**
     * Real per-day activity values (oldest → newest), e.g. pulls
     * touched per day. When omitted, simulated bars are shown.
     */
    data?: number[];
}

export default function ThroughputPanel({ data }: ThroughputPanelProps) {
    // Simulated fallback, computed once (the original re-rolled on every render)
    const [simulated] = useState(() => Array.from({ length: 30 }, () => 20 + Math.random() * 80));

    const values = useMemo(() => data ?? simulated, [data, simulated]);
    const max = Math.max(...values, 1);

    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<Gauge className="w-3 h-3" />} title="THROUGHPUT" />
                <div className="h-12 flex items-end gap-px">
                    {values.map((v, i) => (
                        <div
                            key={i}
                            className="flex-1 bg-amber-500/50 rounded-t"
                            style={{ height: `${(v / max) * 100}%`, opacity: 0.3 + (v / max) * 0.7 }}
                        />
                    ))}
                </div>
            </div>
        </Card>
    );
}
