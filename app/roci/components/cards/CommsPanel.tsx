import Card, { CardHeader } from '../core/Card';
import { Radio } from 'lucide-react';

interface CommsChannel {
    ch: string;
    type: string;
}

interface CommsPanelProps {
    channels?: CommsChannel[];
}

const DEFAULT_CHANNELS: CommsChannel[] = [
    { ch: 'ALPHA-7', type: 'ENCRYPTED' },
    { ch: 'BRAVO-3', type: 'SECURE' },
    { ch: 'DELTA-9', type: 'ENCRYPTED' },
];

export default function CommsPanel({ channels = DEFAULT_CHANNELS }: CommsPanelProps) {
    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<Radio className="w-3 h-3" />} title="COMMS" />
                {channels.map((c, i) => (
                    <div key={i} className="flex justify-between py-1 border-b border-amber-900/10 last:border-0">
                        <span className="text-[10px] text-amber-400/80 font-bold">{c.ch}</span>
                        <span className="text-[10px] text-amber-600/60">{c.type}</span>
                    </div>
                ))}
            </div>
        </Card>
    );
}
