'use client';

import { useState, useEffect, useCallback } from 'react';
import type { PullRequest, PullRequestInsert } from '../types';
import { loadPrs, deletePr, updateField, upsertPr } from '../lib/data';
import DashboardLayout from '../components/core/DashboardLayout';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PRTable from '../components/PRTable/PRTable';
import PRForm from '../components/PRForm';
import OpsSummary from '../components/cards/OpsSummary';
import SignalPanel from '../components/cards/SignalPanel';
import DeltaTrack from '../components/cards/DeltaTrack';
import DefensePanel from '../components/cards/DefensePanel';
import PowerGrid from '../components/cards/PowerGrid';
import SystemsPanel from '../components/cards/SystemsPanel';
import CommsPanel from '../components/cards/CommsPanel';
import ThroughputPanel from '../components/cards/ThroughputPanel';

function App() {
    const [prs, setPrs] = useState<PullRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingPr, setEditingPr] = useState<PullRequest | null>(null);

    const fetchPrs = useCallback(async () => {
        try {
            const prsData = await loadPrs();
            setPrs(prsData);
        } catch {
            console.error('Fetch error');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchPrs();
    }, [fetchPrs]);

    const handleDelete = async (id: string) => {
        await deletePr(id);
        setPrs((prev) => prev.filter((p) => p.id !== id));
    };

    const handleStatusChange = async (id: string, newStatus: PullRequest['status']) => {
        const prs = await loadPrs();
        const updated = prs.map((p) =>
            p.id === id ? { ...p, status: newStatus, updated_at: new Date().toISOString() } : p
        );
        await updateField(id, { status: newStatus, updated_at: new Date().toISOString() });
        setPrs(updated);
    };

    const handleSave = async (data: PullRequestInsert) => {
        let newPr;
        if (editingPr) {
            await updateField(editingPr.id, data);
            const prs = await loadPrs();
            newPr = prs.find((p) => p.id === editingPr.id);
        } else {
            newPr = await upsertPr(data);
        }
        if (newPr) setPrs((prev) => [newPr as PullRequest, ...prev]);
        setShowForm(false);
        setEditingPr(null);
    };

    const handleCreate = () => {
        setEditingPr(null);
        setShowForm(true);
    };

    const handleEdit = (pr: PullRequest) => {
        setEditingPr(pr);
        setShowForm(true);
    };

    const leftSidebar = (
        <>
            <OpsSummary prs={prs} />
            <SignalPanel />
            <DeltaTrack prs={prs} />
            <DefensePanel />
        </>
    );

    const mainContent = (
        <PRTable
            prs={prs}
            loading={loading}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
            onEdit={handleEdit}
            onCreate={handleCreate}
        />
    );

    const rightSidebar = (
        <>
            <PowerGrid />
            <SystemsPanel />
            <CommsPanel />
            <ThroughputPanel />
        </>
    );

    return (
        <div className="rosi-root">
            <DashboardLayout
                header={<Header />}
                leftSidebar={leftSidebar}
                main={mainContent}
                rightSidebar={rightSidebar}
                footer={<Footer transmissionCount={prs.length} />}
            />

            {showForm && (
                <PRForm
                    pr={editingPr}
                    onClose={() => {
                        setShowForm(false);
                        setEditingPr(null);
                    }}
                    onSave={handleSave}
                />
            )}
        </div>
    );
}

export default App;
