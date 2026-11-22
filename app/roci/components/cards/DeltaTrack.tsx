import Card, { CardHeader } from '../core/Card';
import { Activity } from 'lucide-react';
import type { PullRequest } from '../../types';

interface DeltaTrackProps {
    prs: PullRequest[];
}

export default function DeltaTrack({ prs }: DeltaTrackProps) {
    const totalAdditions = prs.reduce((s, p) => s + p.additions, 0);
    const totalDeletions = prs.reduce((s, p) => s + p.deletions, 0);
    const total = Math.max(totalAdditions + totalDeletions, 1);

    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<Activity className="w-3 h-3" />} title="DELTA TRACK" />
                <div className="space-y-2">
                    <div>
                        <div className="flex justify-between text-[10px] mb-1">
                            <span className="text-green-400/70">+ADDITIONS</span>
                            <span className="text-green-400">{totalAdditions.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-1 bg-amber-950/50 rounded overflow-hidden">
                            <div
                                className="h-full bg-green-500/60"
                                style={{ width: `${Math.min(100, (totalAdditions / total) * 100)}%` }}
                            />
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-[10px] mb-1">
                            <span className="text-red-400/70">-DELETIONS</span>
                            <span className="text-red-400">{totalDeletions.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-1 bg-amber-950/50 rounded overflow-hidden">
                            <div
                                className="h-full bg-red-500/60"
                                style={{ width: `${Math.min(100, (totalDeletions / total) * 100)}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
}
