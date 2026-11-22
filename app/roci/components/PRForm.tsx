import React, { useState } from 'react';
import { X, GitPullRequest } from 'lucide-react';
import type { PullRequest, PullRequestInsert } from '../types';
import { ALL_STATUSES, ALL_PRIORITIES } from '../config/constants';

interface PRFormProps {
    pr: PullRequest | null;
    onClose: () => void;
    onSave: (data: PullRequestInsert) => Promise<void>;
}

const inputCls =
    'w-full bg-amber-950/30 border border-amber-900/30 rounded px-2 py-1.5 text-xs text-amber-200/90 placeholder:text-amber-700/40 outline-none focus:border-amber-700/50 transition-colors';
const labelCls = 'text-[10px] text-amber-600/70 mb-1 block tracking-wider';

export default function PRForm({ pr, onClose, onSave }: PRFormProps) {
    const [form, setForm] = useState<PullRequestInsert>({
        title: pr?.title ?? '',
        author: pr?.author ?? '',
        repository: pr?.repository ?? '',
        branch: pr?.branch ?? '',
        target: pr?.target ?? 'main',
        status: pr?.status ?? 'open',
        priority: pr?.priority ?? 'routine',
        number: pr?.number ?? 0,
        additions: pr?.additions ?? 0,
        deletions: pr?.deletions ?? 0,
        description: pr?.description ?? '',
    });
    const [saving, setSaving] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.title || !form.author || !form.repository || !form.branch) return;
        setSaving(true);
        await onSave(form);
        setSaving(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            <div
                className="relative bg-[#0d1219] border border-amber-900/40 rounded-lg p-4 md:p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-amber-900/30">
                    <div className="flex items-center gap-2">
                        <GitPullRequest className="w-4 h-4 text-amber-500/70" />
                        <h2 className="text-xs font-bold tracking-wider text-amber-300/90">
                            {pr ? 'EDIT TRANSMISSION' : 'NEW TRANSMISSION'}
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-amber-900/30 rounded text-amber-600/60 hover:text-amber-400/80 transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <label className={labelCls}>TITLE *</label>
                        <input
                            value={form.title}
                            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                            className={inputCls}
                            placeholder="Transmission subject..."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className={labelCls}>AUTHOR *</label>
                            <input
                                value={form.author}
                                onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                                className={inputCls}
                                placeholder="Callsign..."
                            />
                        </div>
                        <div>
                            <label className={labelCls}>REPOSITORY *</label>
                            <input
                                value={form.repository}
                                onChange={(e) => setForm((f) => ({ ...f, repository: e.target.value }))}
                                className={inputCls}
                                placeholder="Repo ID..."
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className={labelCls}>SOURCE BRANCH *</label>
                            <input
                                value={form.branch}
                                onChange={(e) => setForm((f) => ({ ...f, branch: e.target.value }))}
                                className={inputCls}
                                placeholder="feature/..."
                            />
                        </div>
                        <div>
                            <label className={labelCls}>TARGET BRANCH</label>
                            <input
                                value={form.target}
                                onChange={(e) => setForm((f) => ({ ...f, target: e.target.value }))}
                                className={inputCls}
                                placeholder="main"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className={labelCls}>STATUS</label>
                            <select
                                value={form.status}
                                onChange={(e) =>
                                    setForm((f) => ({ ...f, status: e.target.value as PullRequest['status'] }))
                                }
                                className={inputCls}>
                                {ALL_STATUSES.map((s) => (
                                    <option key={s} value={s}>
                                        {s.toUpperCase()}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className={labelCls}>PRIORITY</label>
                            <select
                                value={form.priority}
                                onChange={(e) =>
                                    setForm((f) => ({ ...f, priority: e.target.value as PullRequest['priority'] }))
                                }
                                className={inputCls}>
                                {ALL_PRIORITIES.map((p) => (
                                    <option key={p} value={p}>
                                        {p.toUpperCase()}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className={labelCls}>+ADDITIONS</label>
                            <input
                                type="number"
                                min={0}
                                value={form.additions}
                                onChange={(e) => setForm((f) => ({ ...f, additions: parseInt(e.target.value) || 0 }))}
                                className={inputCls}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>-DELETIONS</label>
                            <input
                                type="number"
                                min={0}
                                value={form.deletions}
                                onChange={(e) => setForm((f) => ({ ...f, deletions: parseInt(e.target.value) || 0 }))}
                                className={inputCls}
                            />
                        </div>
                    </div>

                    <div>
                        <label className={labelCls}>TRANSMISSION BODY</label>
                        <textarea
                            value={form.description ?? ''}
                            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                            className={`${inputCls} h-24 resize-none`}
                            placeholder="Describe the changes..."
                        />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-3 py-1.5 text-[10px] bg-amber-950/30 border border-amber-900/30 rounded text-amber-600/70 hover:bg-amber-950/50 transition-colors">
                            CANCEL
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="px-4 py-1.5 text-[10px] font-bold tracking-wider bg-amber-900/40 border border-amber-900/50 rounded text-amber-300/90 hover:bg-amber-900/60 transition-colors disabled:opacity-50">
                            {saving ? 'TRANSMITTING...' : pr ? 'UPDATE' : 'TRANSMIT'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
