import Card, { CardHeader } from '../core/Card';
import { Gauge } from 'lucide-react';

export default function ThroughputPanel() {
    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<Gauge className="w-3 h-3" />} title="THROUGHPUT" />
                <div className="h-12 flex items-end gap-px">
                    {[...Array(30)].map((_, i) => (
                        <div
                            key={i}
                            className="flex-1 bg-amber-500/50 rounded-t"
                            style={{ height: `${20 + Math.random() * 80}%`, opacity: 0.3 + Math.random() * 0.7 }}
                        />
                    ))}
                </div>
            </div>
        </Card>
    );
}
