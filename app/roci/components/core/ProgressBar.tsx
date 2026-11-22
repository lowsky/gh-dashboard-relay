interface ProgressBarProps {
    value: number;
    color: string;
    label: string;
    valueLabel?: string;
    className?: string;
}

export default function ProgressBar({ value, color, label, valueLabel, className = '' }: ProgressBarProps) {
    return (
        <div className={className}>
            <div className="flex justify-between text-[10px] mb-1">
                <span className="text-amber-600/60">{label}</span>
                <span className={color}>{valueLabel ?? `${value}%`}</span>
            </div>
            <div className="w-full h-1 bg-amber-950/50 rounded overflow-hidden">
                <div
                    className={`h-full ${color.replace('text-', 'bg-')}`}
                    style={{ width: `${Math.min(100, value)}%` }}
                />
            </div>
        </div>
    );
}

interface GradientBarProps {
    value: number;
    fromColor: string;
    toColor: string;
    label: string;
    valueLabel?: string;
    className?: string;
}

export function GradientBar({ value, fromColor, toColor, label, valueLabel, className = '' }: GradientBarProps) {
    return (
        <div className={className}>
            <div className="flex justify-between text-[10px] mb-1">
                <span className="text-amber-600/60">{label}</span>
                <span className={toColor}>{valueLabel ?? `${value}%`}</span>
            </div>
            <div className="w-full h-1 bg-amber-950/50 rounded overflow-hidden">
                <div
                    className={`h-full bg-gradient-to-r ${fromColor} ${toColor}`}
                    style={{ width: `${Math.min(100, value)}%` }}
                />
            </div>
        </div>
    );
}
