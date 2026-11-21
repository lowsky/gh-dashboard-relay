import Card, { CardHeader } from '../core/Card';
import { Zap } from 'lucide-react';
import { GradientBar } from '../core/ProgressBar';

export default function PowerGrid() {
    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<Zap className="w-3 h-3" />} title="POWER GRID" />
                <div className="space-y-2">
                    <GradientBar
                        value={96}
                        fromColor="from-green-600/70"
                        toColor="to-green-400/70"
                        label="PRIMARY"
                        valueLabel="96%"
                    />
                    <GradientBar
                        value={100}
                        fromColor="from-amber-600/70"
                        toColor="to-amber-400/70"
                        label="BACKUP"
                        valueLabel="100%"
                    />
                </div>
            </div>
        </Card>
    );
}
