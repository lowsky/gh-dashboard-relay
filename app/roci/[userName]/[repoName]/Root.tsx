import { GitHubError, getBranches, getPullRequests, getRateLimit } from '../../lib/github';
import { buildActivity, deriveCiStatus, toDisplayPull } from '../../lib/mapPullRequest';

import DashboardLayout from '../../components/core/DashboardLayout';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PRTable from '../../components/PRTable/PRTable';
import OpsSummary from '../../components/cards/OpsSummary';
import SignalPanel from '../../components/cards/SignalPanel';
import DeltaTrack from '../../components/cards/DeltaTrack';
import DefensePanel from '../../components/cards/DefensePanel';
import PowerGrid from '../../components/cards/PowerGrid';
import SystemsPanel from '../../components/cards/SystemsPanel';
import CommsPanel from '../../components/cards/CommsPanel';
import ThroughputPanel from '../../components/cards/ThroughputPanel';
import ErrorPanel from '../../components/ErrorPanel';

interface RootProps {
    /**
     * Only ever used server-side here – unlike the Relay path,
     * the token never reaches the client bundle.
     */
    authToken: string;
    userName: string;
    repoName: string;
}

export default async function Root({ authToken, userName, repoName }: RootProps) {
    // One data piece degrading only degrades its own panel –
    // it must never sink the whole bridge.
    const [pullsResult, branchesResult, rateResult] = await Promise.allSettled([
        getPullRequests(authToken, userName, repoName, 'all'),
        getBranches(authToken, userName, repoName),
        getRateLimit(authToken),
    ]);

    const pulls = pullsResult.status === 'fulfilled' ? pullsResult.value : null;

    if (!pulls) {
        const reason = pullsResult.status === 'rejected' ? pullsResult.reason : null;
        const notFound = reason instanceof GitHubError && reason.status === 404;
        const rateLimited = reason instanceof GitHubError && (reason.status === 403 || reason.status === 429);
        return (
            <ErrorPanel
                message={
                    notFound
                        ? `NO SUCH REPOSITORY: "${userName}/${repoName}"`
                        : rateLimited
                          ? 'GITHUB RATE LIMIT REACHED – AUTHENTICATE OR WAIT FOR THE RESET'
                          : 'GITHUB LINK UNSTABLE – TRY AGAIN SHORTLY'
                }
                backHref={`/roci/${userName}`}
            />
        );
    }

    const branches = branchesResult.status === 'fulfilled' ? branchesResult.value : [];
    const rate = rateResult.status === 'fulfilled' ? rateResult.value : null;

    const prs = pulls.map((pull) => toDisplayPull(pull, repoName));
    const ciStatus = deriveCiStatus(pulls);
    const activity = buildActivity(pulls);

    const corePct = rate ? (rate.core.remaining / rate.core.limit) * 100 : null;
    const searchPct = rate ? (rate.search.remaining / rate.search.limit) * 100 : null;

    const systems = [
        {
            name: 'API',
            val: corePct == null ? 'UNKNOWN' : corePct > 20 ? 'NOMINAL' : 'DEGRADED',
            color: corePct == null ? 'text-amber-600/60' : corePct > 20 ? 'text-green-400' : 'text-orange-400',
        },
        {
            name: 'CI GRID',
            val: ciStatus === 'secure' ? 'SECURE' : 'ALERT',
            color: ciStatus === 'secure' ? 'text-green-400' : 'text-orange-400',
        },
        { name: 'CARGO', val: `${pulls.length} PULLS`, color: 'text-amber-400/80' },
        { name: 'NAV', val: `${branches.length} BRANCHES`, color: 'text-amber-400/80' },
    ];

    const channels = [
        {
            ch: 'GITHUB API',
            type: corePct == null ? 'UNKNOWN' : corePct > 20 ? 'STABLE' : 'CONGESTED',
        },
        { ch: `PULLS: ${pulls.length}`, type: 'LINK' },
        { ch: `BRANCHES: ${branches.length}`, type: 'LINK' },
    ];

    return (
        <div className="roci-root">
            <DashboardLayout
                header={
                    <Header
                        title={repoName}
                        sub={
                            <>
                                <a href={`/roci/${userName}`}>{`REGISTRY: ${userName}`}</a>/
                                <a href={`https://www.github.com/${userName}/${repoName}`}>${repoName}</a>
                                {` // MERGE CONTROL`}
                            </>
                        }
                    />
                }
                leftSidebar={
                    <>
                        <OpsSummary prs={prs} />
                        <SignalPanel strength={corePct ?? undefined} />
                        <DeltaTrack prs={prs} />
                        <DefensePanel status={ciStatus} />
                    </>
                }
                main={<PRTable prs={prs} readOnly />}
                rightSidebar={
                    <>
                        <PowerGrid primary={corePct ?? undefined} backup={searchPct ?? undefined} />
                        <SystemsPanel systems={systems} />
                        <CommsPanel channels={channels} />
                        <ThroughputPanel data={activity} />
                    </>
                }
                footer={<Footer transmissionCount={pulls.length} />}
            />
        </div>
    );
}
