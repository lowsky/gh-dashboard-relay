'use client';
import { useState, useMemo } from 'react';
import { Search, Filter, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import Card from '../core/Card';
import { PRIORITY_ORDER, STATUS_ORDER } from '../../config/constants';
import type { PullRequest, SortField, SortDir } from '../../types';
import PRTableRow from './PRTableRow';

interface PRTableProps {
    prs: PullRequest[];
    loading?: boolean;
    /**
     * Real GitHub data is read-only for now: hide create/edit/delete
     * and the status-change buttons.
     */
    readOnly?: boolean;
    onDelete?: (id: string) => void;
    onStatusChange?: (id: string, status: PullRequest['status']) => void;
    onEdit?: (pr: PullRequest) => void;
    onCreate?: () => void;
}

export default function PRTable({
    prs,
    loading = false,
    readOnly = false,
    onDelete,
    onStatusChange,
    onEdit,
    onCreate,
}: PRTableProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [sortField, setSortField] = useState<SortField>('created_at');
    const [sortDir, setSortDir] = useState<SortDir>('desc');
    const [expandedPr, setExpandedPr] = useState<string | null>(null);

    const toggleSort = (field: SortField) => {
        if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
        else {
            setSortField(field);
            setSortDir('desc');
        }
    };

    const filtered = useMemo(() => {
        const data = prs.filter((p) => {
            if (filterStatus !== 'all' && p.status !== filterStatus) return false;
            if (searchQuery) {
                const q = searchQuery.toLowerCase();
                return (
                    p.title.toLowerCase().includes(q) ||
                    p.author.toLowerCase().includes(q) ||
                    p.repository.toLowerCase().includes(q) ||
                    p.branch.toLowerCase().includes(q)
                );
            }
            return true;
        });

        const dir = sortDir === 'asc' ? 1 : -1;
        data.sort((a, b) => {
            if (sortField === 'priority') return (PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]) * dir;
            if (sortField === 'status') return (STATUS_ORDER[a.status] - STATUS_ORDER[b.status]) * dir;
            return (new Date(a.created_at).getTime() - new Date(b.created_at).getTime()) * dir;
        });

        return data;
    }, [prs, filterStatus, searchQuery, sortField, sortDir]);

    const SortButton = ({ field, label, width }: { field: SortField; label: string; width: string }) => (
        <button
            onClick={() => toggleSort(field)}
            className={`flex items-center gap-1 hover:text-amber-400/80 transition-colors ${width}`}>
            {label}
            {sortField === field &&
                (sortDir === 'asc' ? <ChevronUp className="w-2.5 h-2.5" /> : <ChevronDown className="w-2.5 h-2.5" />)}
        </button>
    );

    return (
        <div className="space-y-3">
            <Card>
                <div className="p-3">
                    <div className="flex flex-col md:flex-row md:items-center gap-3">
                        {/* Search */}
                        <div className="flex-1 flex items-center gap-2 bg-amber-950/30 border border-amber-900/20 rounded px-2 py-1.5">
                            <Search className="w-3 h-3 text-amber-600/60" />
                            <input
                                type="text"
                                placeholder="SEARCH TRANSMISSIONS..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="flex-1 bg-transparent text-xs text-amber-200/90 placeholder:text-amber-700/50 outline-none"
                            />
                        </div>

                        {/* Status Filter */}
                        <div className="flex items-center gap-2 bg-amber-950/30 border border-amber-900/20 rounded px-2 py-1.5">
                            <Filter className="w-3 h-3 text-amber-600/60" />
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="bg-transparent text-xs text-amber-200/90 outline-none cursor-pointer">
                                <option value="all" className="bg-[#0d1219]">
                                    ALL STATUS
                                </option>
                                <option value="open" className="bg-[#0d1219]">
                                    OPEN
                                </option>
                                <option value="review" className="bg-[#0d1219]">
                                    IN REVIEW
                                </option>
                                <option value="approved" className="bg-[#0d1219]">
                                    APPROVED
                                </option>
                                <option value="merged" className="bg-[#0d1219]">
                                    MERGED
                                </option>
                                <option value="closed" className="bg-[#0d1219]">
                                    CLOSED
                                </option>
                            </select>
                        </div>

                        {/* New PR Button (mock mode only) */}
                        {!readOnly && (
                            <button
                                onClick={onCreate}
                                className="flex items-center gap-1.5 bg-amber-900/30 border border-amber-900/50 rounded px-3 py-1.5 text-[10px] font-bold tracking-wider text-amber-300/90 hover:bg-amber-900/50 transition-all">
                                    <Plus className="w-3 h-3" />
                                    NEW TRANSMISSION
                                </button>
                        )}
                    </div>

                    {/* Sort headers */}
                    <div className="hidden md:flex items-center gap-4 mt-2 pt-2 border-t border-amber-900/20 text-[10px] text-amber-600/60">
                        <span className="w-8">#</span>
                        <span className="flex-1">TITLE / AUTHOR</span>
                        <SortButton field="status" label="STATUS" width="w-24" />
                        <SortButton field="priority" label="PRIORITY" width="w-20" />
                        <SortButton field="created_at" label="RECVD" width="w-28" />
                        {!readOnly && <span className="w-20 text-right">ACTIONS</span>}
                    </div>
                </div>
            </Card>

            {/* PR List */}
            <div className="space-y-1.5 min-h-[400px]">
                {loading ? (
                    <div className="flex items-center justify-center h-64 text-amber-600/60 text-xs">
                        <div className="animate-pulse">RECEIVING TRANSMISSIONS...</div>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="flex items-center justify-center h-64 text-amber-600/60 text-xs">
                        NO TRANSMISSIONS DETECTED
                    </div>
                ) : (
                    filtered.map((pr, idx) => (
                        <PRTableRow
                            key={pr.id}
                            pr={pr}
                            index={idx}
                            isExpanded={expandedPr === pr.id}
                            readOnly={readOnly}
                            onToggle={() => setExpandedPr((prev) => (prev === pr.id ? null : pr.id))}
                            onDelete={onDelete}
                            onEdit={onEdit}
                            onStatusChange={onStatusChange}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
