import Card, { CardHeader } from '../core/Card';
import { Zap } from 'lucide-react';
import { GradientBar } from '../core/ProgressBar';

interface PowerGridProps {
    /** Percent values in 0..100; when omitted, simulated levels are shown. */
    primary?: number;
    backup?: number;
}

export default function PowerGrid({ primary = 96, backup = 100 }: PowerGridProps) {
    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<Zap className="w-3 h-3" />} title="POWER GRID" />
                <div className="space-y-2">
                    <GradientBar
                        value={primary}
                        fromColor="from-green-600/70"
                        toColor="to-green-400/70"
                        label="PRIMARY"
                        valueLabel={`${Math.round(primary)}%`}
                    />
                    <GradientBar
                        value={backup}
                        fromColor="from-amber-600/70"
                        toColor="to-amber-400/70"
                        label="BACKUP"
                        valueLabel={`${Math.round(backup)}%`}
                    />
                </div>
            </div>
        </Card>
    );
}
