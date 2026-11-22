import { ArrowUp, ArrowDown } from 'lucide-react';
import Card, { CardSection, CardLabel } from '../core/Card';
import { STATUS_CONFIG, PRIORITY_CONFIG, ALL_STATUSES } from '../../config/constants';
import type { PullRequest } from '../../types';
import { Edit3, Trash2 } from 'lucide-react';

interface PRTableRowProps {
    pr: PullRequest;
    index: number;
    isExpanded: boolean;
    readOnly?: boolean;
    onToggle: () => void;
    onDelete?: (id: string) => void;
    onEdit?: (pr: PullRequest) => void;
    onStatusChange?: (id: string, status: PullRequest['status']) => void;
}

export default function PRTableRow({
    pr,
    index,
    isExpanded,
    readOnly = false,
    onToggle,
    onDelete,
    onEdit,
    onStatusChange,
}: PRTableRowProps) {
    const sc = STATUS_CONFIG[pr.status];
    const pc = PRIORITY_CONFIG[pr.priority];
    const StatusIcon = sc.icon;

    return (
        <Card variant={pr.priority === 'critical' ? 'critical' : 'default'}>
            <div
                className="flex items-center gap-2 md:gap-4 p-2 md:p-3 cursor-pointer hover:bg-amber-950/20 transition-colors"
                onClick={onToggle}>
                <div className={`w-2 h-2 rounded-full ${sc.glow} ${sc.color.replace('text-', 'bg-')}`} />

                <div className="flex-1 min-w-0">
                    <div className="text-xs text-amber-200/90 truncate font-bold">{pr.title}</div>
                    <div className="text-[10px] text-amber-600/60 truncate">
                        {
                            pr.author
                            // pr.repository
                            // pr.branch
                            // pr.target
                        }
                    </div>
                </div>
                <span className="text-[5px] text-amber-700/50 w-14 hidden md:block">
                    {pr.url ? (
                        <a href={pr.url} target="_blank" rel="noreferrer">
                            #{String(pr.number)}
                        </a>
                    ) : (
                        `#${String(pr.number)}`
                    )}
                </span>

                <div className="flex items-center gap-1 w-20 md:w-24">
                    <StatusIcon className={`w-3 h-3 ${sc.color}`} />
                    <span className={`text-[10px] font-bold ${sc.color} hidden md:inline`}>{sc.label}</span>
                </div>

                <div
                    className={`text-[10px] px-1.5 py-0.5 rounded border w-16 md:w-20 text-center ${pc.bg} ${pc.color}`}>
                    {pc.label}
                </div>

                <div className="text-[10px] text-amber-700/60 w-24 hidden md:block">
                    {new Date(pr.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
                </div>

                {!readOnly && (
                    <div
                        className="flex items-center gap-1 w-16 md:w-20 justify-end"
                        onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => onEdit?.(pr)}
                            className="p-1 hover:bg-amber-900/30 rounded transition-colors text-amber-600/60 hover:text-amber-400/80">
                            <Edit3 className="w-3 h-3" />
                        </button>
                        <button
                            onClick={() => onDelete?.(pr.id)}
                            className="p-1 hover:bg-red-900/30 rounded transition-colors text-amber-600/60 hover:text-red-400/80">
                            <Trash2 className="w-3 h-3" />
                        </button>
                    </div>
                )}
            </div>

            {isExpanded && (
                <div className="px-3 pb-3 pt-0 border-t border-amber-900/20 mt-0">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                        <CardSection>
                            <CardLabel>ADDITIONS</CardLabel>
                            <div className="text-sm text-green-400 font-bold flex items-center gap-1">
                                <ArrowUp className="w-3 h-3" />+{pr.additions}
                            </div>
                        </CardSection>
                        <CardSection>
                            <CardLabel>DELETIONS</CardLabel>
                            <div className="text-sm text-red-400 font-bold flex items-center gap-1">
                                <ArrowDown className="w-3 h-3" />-{pr.deletions}
                            </div>
                        </CardSection>
                        <CardSection>
                            <CardLabel>BRANCH</CardLabel>
                            <div className="text-sm text-amber-400/90 font-bold truncate">
                                {pr.branch} &rarr; {pr.target}
                            </div>
                        </CardSection>
                        <CardSection>
                            <CardLabel>UPDATED</CardLabel>
                            <div className="text-[11px] text-amber-400/80">
                                {new Date(pr.updated_at).toLocaleString()}
                            </div>
                        </CardSection>
                    </div>

                    {readOnly ? (
                        pr.url && (
                            <div className="mt-3">
                                <a
                                    href={pr.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-block text-[9px] px-2 py-1 rounded border text-amber-400/80 bg-amber-950/20 border-amber-900/40 hover:bg-amber-950/40 transition-all">
                                    VIEW ON GITHUB ↗
                                </a>
                            </div>
                        )
                    ) : (
                        <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                            <a
                                href={pr.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-block text-[9px] px-2 py-1 rounded border text-amber-400/80 bg-amber-950/20 border-amber-900/40 hover:bg-amber-950/40 transition-all">
                                VIEW ON GITHUB ↗
                            </a>

                            <span className="text-[9px] text-amber-600/60 mr-1">STATUS CHANGE:</span>
                            {ALL_STATUSES.map((s) => (
                                <button
                                    key={s}
                                    onClick={() => onStatusChange?.(pr.id, s)}
                                    disabled={pr.status === s}
                                    className={`text-[9px] px-2 py-1 rounded border transition-all ${
                                        pr.status === s
                                            ? `${STATUS_CONFIG[s].color} bg-amber-950/40 border-amber-900/40 font-bold`
                                            : 'text-amber-600/60 bg-amber-950/20 border-amber-900/20 hover:bg-amber-950/40 hover:text-amber-400/80'
                                    }`}>
                                    {STATUS_CONFIG[s].label}
                                </button>
                            ))}
                        </div>
                    )}

                    {pr.description && (
                        <CardSection className="mt-3">
                            <CardLabel>TRANSMISSION BODY</CardLabel>
                            <div className="text-[11px] text-amber-300/80 whitespace-pre-wrap">{pr.description}</div>
                        </CardSection>
                    )}
                </div>
            )}
        </Card>
    );
}
