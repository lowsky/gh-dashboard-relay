import type { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    variant?: 'default' | 'critical' | 'expanded';
}

export default function Card({ children, className = '', variant = 'default' }: CardProps) {
    const variantBorder = {
        default: 'border-amber-900/30',
        critical: 'border-red-900/50',
        expanded: 'border-amber-900/30 ring-1 ring-amber-900/30',
    };

    return (
        <div className={`bg-[#0d1219]/90 border rounded backdrop-blur-sm ${variantBorder[variant]} ${className}`}>
            {children}
        </div>
    );
}

interface CardHeaderProps {
    icon: ReactNode;
    title: string;
    className?: string;
}

export function CardHeader({ icon, title, className = '' }: CardHeaderProps) {
    return (
        <div className={`flex items-center gap-2 mb-3 text-amber-600/80 ${className}`}>
            {icon}
            <h2 className="text-[10px] font-bold tracking-wider">{title}</h2>
        </div>
    );
}

interface CardSectionProps {
    children: ReactNode;
    className?: string;
}

export function CardSection({ children, className = '' }: CardSectionProps) {
    return <div className={`bg-amber-950/20 rounded p-2 ${className}`}>{children}</div>;
}

interface CardLabelProps {
    children: ReactNode;
    className?: string;
}

export function CardLabel({ children, className = '' }: CardLabelProps) {
    return <div className={`text-[9px] text-amber-600/60 mb-1 ${className}`}>{children}</div>;
}
