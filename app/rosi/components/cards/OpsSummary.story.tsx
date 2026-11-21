import preview from '../../../../.storybook/preview';

// tailwind for the rosi components
import '../../index.css';

import OpsSummary from './OpsSummary';
import { mockPullRequests } from '../mockPullRequests';

const meta = preview.meta({
    component: OpsSummary,
});

export default meta;

export const Default = meta.story({
    args: {
        prs: mockPullRequests,
    },
});
