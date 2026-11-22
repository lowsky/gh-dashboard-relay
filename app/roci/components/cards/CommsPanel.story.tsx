import preview from '../../../../.storybook/preview';

// tailwind for the roci components
import '../../index.css';

import CommsPanel from './CommsPanel';

const meta = preview.meta({
    component: CommsPanel,
});

export default meta;

/** No props: the default fictional channels. */
export const Simulated = meta.story({
    args: {},
});

/** Real data sources and their current state. */
export const RealChannels = meta.story({
    args: {
        channels: [
            { ch: 'GITHUB API', type: 'STABLE' },
            { ch: 'PULLS: 42', type: 'LINK' },
            { ch: 'BRANCHES: 17', type: 'LINK' },
        ],
    },
});
