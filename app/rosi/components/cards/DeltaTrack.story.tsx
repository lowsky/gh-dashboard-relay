import preview from '../../../../.storybook/preview';

// tailwind for the rosi components
import '../../index.css';

import DeltaTrack from './DeltaTrack';
import { mockPullRequests } from '../mockPullRequests';

const meta = preview.meta({
    component: DeltaTrack,
});

export default meta;

export const Default = meta.story({
    args: {
        prs: mockPullRequests,
    },
});
