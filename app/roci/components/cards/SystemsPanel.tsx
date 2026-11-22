import Card, { CardHeader } from '../core/Card';
import { Cpu } from 'lucide-react';

interface SystemItem {
    name: string;
    val: string;
    color: string;
}

interface SystemsPanelProps {
    systems?: SystemItem[];
}

const DEFAULT_SYSTEMS: SystemItem[] = [
    { name: 'REACTOR', val: 'NOMINAL', color: 'text-green-400' },
    { name: 'LIFE SUP', val: 'ACTIVE', color: 'text-green-400' },
    { name: 'COMMS', val: 'ONLINE', color: 'text-amber-400' },
    { name: 'NAV', val: 'LOCKED', color: 'text-green-400' },
];

export default function SystemsPanel({ systems = DEFAULT_SYSTEMS }: SystemsPanelProps) {
    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<Cpu className="w-3 h-3" />} title="SYSTEMS" />
                {systems.map((s, i) => (
                    <div key={i} className="flex justify-between py-1 border-b border-amber-900/10 last:border-0">
                        <span className="text-[10px] text-amber-700/70">{s.name}</span>
                        <span className={`text-[10px] ${s.color}`}>{s.val}</span>
                    </div>
                ))}
            </div>
        </Card>
    );
}
