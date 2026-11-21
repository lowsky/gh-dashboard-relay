import { getAccessToken } from '../../../lib/getAccessToken';

import AuthPanel from '../../components/AuthPanel';
import { RosiStyles } from '../../components/RosiStyles';
import Root from './Root';

export default async function RosiRepoPage({
    params,
}: {
    params: Promise<{ userName: string; repoName: string }>;
}) {
    const { userName, repoName } = await params;
    const token = await getAccessToken();

    return (
        <>
            <RosiStyles />
            {token ? (
                <Root authToken={token} userName={userName} repoName={repoName} />
            ) : (
                <AuthPanel originalUrl={`/rosi/${userName}/${repoName}`} />
            )}
        </>
    );
}
