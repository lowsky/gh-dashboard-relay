import preview from '../../../../.storybook/preview';

// tailwind for the rosi components (processed via the root postcss.config.js)
import '../../index.css';

import PRTable from './PRTable';
import { mockPullRequests, emptyPullRequests } from '../mockPullRequests';

const meta = preview.meta({
    component: PRTable,
});

export default meta;

/** Real GitHub data: read-only, with the "view on GitHub" link. */
export const LiveGitHub = meta.story({
    args: {
        prs: mockPullRequests,
        readOnly: true,
    },
});

/** Mock demo mode: create/edit/delete + status change buttons. */
export const MockDataWithActions = meta.story({
    args: {
        prs: mockPullRequests,
        readOnly: false,
        onDelete: () => undefined,
        onStatusChange: () => undefined,
        onEdit: () => undefined,
        onCreate: () => undefined,
    },
});

export const Empty = meta.story({
    args: {
        prs: emptyPullRequests,
    },
});
