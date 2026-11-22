import Card, { CardHeader } from '../core/Card';
import { AlertCircle } from 'lucide-react';
import type { PullRequest } from '../../types';

interface OpsSummaryProps {
    prs: PullRequest[];
}

export default function OpsSummary({ prs }: OpsSummaryProps) {
    const statusCounts = prs.reduce(
        (acc, p) => {
            acc[p.status] = (acc[p.status] || 0) + 1;
            return acc;
        },
        {} as Record<string, number>
    );

    const criticalCount = prs.filter((p) => p.priority === 'critical').length;

    const stats = [
        { label: 'TOTAL PRS', value: prs.length, color: 'text-amber-400/90' },
        { label: 'OPEN', value: statusCounts['open'] || 0, color: 'text-green-400' },
        { label: 'IN REVIEW', value: statusCounts['review'] || 0, color: 'text-amber-400' },
        { label: 'MERGED', value: statusCounts['merged'] || 0, color: 'text-purple-400' },
    ];

    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<AlertCircle className="w-3 h-3" />} title="OPS SUMMARY" />
                <div className="space-y-2">
                    {stats.map((s) => (
                        <div key={s.label} className="flex justify-between">
                            <span className="text-[10px] text-amber-700/70">{s.label}</span>
                            <span className={`text-xs font-bold ${s.color}`}>{s.value}</span>
                        </div>
                    ))}
                    {criticalCount > 0 && (
                        <div className="flex justify-between">
                            <span className="text-[10px] text-red-400">CRITICAL</span>
                            <span className="text-xs text-red-400 font-bold animate-pulse">{criticalCount}</span>
                        </div>
                    )}
                </div>
            </div>
        </Card>
    );
}
