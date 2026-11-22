'use client';
import { useState } from 'react';
import Card, { CardHeader } from '../core/Card';
import { Shield, Lock, Unlock } from 'lucide-react';
import type { SystemStatus } from '../../types';

interface DefensePanelProps {
    onStatusChange?: (status: SystemStatus) => void;
    /**
     * Initial status derived from real CI state; the buttons stay
     * interactive and override it locally.
     */
    status?: SystemStatus;
}

export default function DefensePanel({ onStatusChange, status = 'secure' }: DefensePanelProps) {
    const [systemStatus, setSystemStatus] = useState<SystemStatus>(status);

    const handleChange = (status: SystemStatus) => {
        setSystemStatus(status);
        onStatusChange?.(status);
    };

    return (
        <Card>
            <div className="p-3">
                <CardHeader icon={<Shield className="w-3 h-3" />} title="DEFENSES" />
                <div className="grid grid-cols-2 gap-1">
                    <button
                        onClick={() => handleChange('secure')}
                        className={`p-1.5 border rounded text-[10px] transition-all flex flex-col items-center ${
                            systemStatus === 'secure'
                                ? 'bg-green-900/30 border-green-900/50 text-green-400'
                                : 'bg-amber-950/20 border-amber-900/20 text-amber-600/60 hover:bg-green-900/20'
                        }`}>
                        <Unlock className="w-3 h-3 mb-0.5" />
                        OPEN
                    </button>
                    <button
                        onClick={() => handleChange('warning')}
                        className={`p-1.5 border rounded text-[10px] transition-all flex flex-col items-center ${
                            systemStatus === 'warning'
                                ? 'bg-orange-900/30 border-orange-900/50 text-orange-400'
                                : 'bg-amber-950/20 border-amber-900/20 text-amber-600/60 hover:bg-orange-900/20'
                        }`}>
                        <Lock className="w-3 h-3 mb-0.5" />
                        LOCKDN
                    </button>
                </div>
            </div>
        </Card>
    );
}
