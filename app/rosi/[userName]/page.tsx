import Link from 'next/link';
import { FolderGit2, GitPullRequest, History, Star } from 'lucide-react';

import { getAccessToken } from '../../lib/getAccessToken';
import { GitHubError, GitHubRepo, getUserRepos } from '../lib/github';
import AuthPanel from '../components/AuthPanel';
import Card, { CardHeader } from '../components/core/Card';
import ErrorPanel from '../components/ErrorPanel';
import { RosiStyles } from '../components/RosiStyles';

export default async function RosiUserPage({ params }: { params: Promise<{ userName: string }> }) {
    const { userName } = await params;
    const originalUrl = `/rosi/${userName}`;
    const token = await getAccessToken();

    if (!token) {
        return (
            <>
                <RosiStyles />
                <AuthPanel originalUrl={originalUrl} />
            </>
        );
    }

    let repos: GitHubRepo[];
    try {
        repos = await getUserRepos(token, userName);
    } catch (error) {
        const notFound = error instanceof GitHubError && error.status === 404;
        return (
            <>
                <RosiStyles />
                <ErrorPanel
                    message={
                        notFound
                            ? `NO SQUADRON FOUND FOR "${userName}"`
                            : 'GITHUB LINK UNSTABLE – THE SQUADRON COULD NOT BE REACHED'
                    }
                    backHref="/rosi"
                    backLabel="BACK TO HQ"
                />
            </>
        );
    }

    return (
        <>
            <RosiStyles />
            <div className="rosi-root p-4">
                <div className="flex items-center justify-between border-b border-amber-800/40 pb-3 mb-4 px-2">
                    <div>
                        <h1 className="text-sm md:text-lg font-bold tracking-[0.3em] text-amber-200/90 uppercase">
                            {userName}
                        </h1>
                        <div className="text-[10px] text-amber-600/60 tracking-widest">
                            SQUADRON: {userName} // {repos.length} VESSELS
                        </div>
                    </div>
                    <a
                        href="/rosi"
                        className="text-[10px] tracking-widest text-amber-600/60 hover:text-amber-400/80">
                        HQ
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                    {repos.map((repo) => (
                        <Link key={repo.id} href={`/rosi/${userName}/${repo.name}`} className="group">
                            <Card className="h-full group-hover:border-amber-700/50 transition-colors">
                                <div className="p-3 space-y-2">
                                    <CardHeader icon={<FolderGit2 className="w-3 h-3" />} title={repo.name} />
                                    {repo.description && (
                                        <p className="text-[11px] text-amber-300/70 line-clamp-2">
                                            {repo.description}
                                        </p>
                                    )}
                                    <div className="flex justify-between text-[10px] text-amber-600/60 pt-1">
                                        <span className="flex items-center gap-1">
                                            <GitPullRequest className="w-3 h-3" />
                                            {repo.open_issues_count}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Star className="w-3 h-3" />
                                            {repo.stargazers_count}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <History className="w-3 h-3" />
                                            {new Date(repo.pushed_at).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: '2-digit',
                                            })}
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
