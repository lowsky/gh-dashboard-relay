import Card, { CardHeader } from './core/Card';
import { ShieldAlert } from 'lucide-react';

interface AuthPanelProps {
    /** Where to return after the GitHub OAuth dance. */
    originalUrl: string;
}

/**
 * Shown when the visitor has not (yet) authorized this app with GitHub.
 * Reuses the app's existing /api/auth/login OAuth route.
 */
export default function AuthPanel({ originalUrl }: AuthPanelProps) {
    return (
        <div className="roci-root flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <div className="p-4 space-y-3">
                    <CardHeader icon={<ShieldAlert className="w-3 h-3" />} title="AUTHENTICATION REQUIRED" />
                    <p className="text-xs text-amber-300/80">
                        The roci bridge needs a GitHub token to fetch real data. Authorize this app with GitHub, then
                        come back:
                    </p>
                    <a
                        href={`/api/auth/login?original_url=${encodeURIComponent(originalUrl)}`}
                        className="inline-block bg-amber-900/30 border border-amber-900/50 rounded px-3 py-2 text-[10px] font-bold tracking-wider text-amber-300/90 hover:bg-amber-900/50 transition-all">
                        AUTHENTICATE WITH GITHUB
                    </a>
                </div>
            </Card>
        </div>
    );
}
