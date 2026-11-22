import preview from '../../../../.storybook/preview';

// tailwind for the roci components
import '../../index.css';

import ThroughputPanel from './ThroughputPanel';

const meta = preview.meta({
    component: ThroughputPanel,
});

export default meta;

/** No props: the simulated random bars. */
export const Simulated = meta.story({
    args: {},
});

/** Real per-day pull activity (oldest → newest). */
export const RealActivity = meta.story({
    args: {
        data: [0, 1, 0, 2, 1, 0, 3, 1, 2, 0, 1, 4, 2, 1, 0, 1, 2, 3, 1, 2, 0, 1, 5, 2, 1, 3, 2, 1, 2, 4],
    },
});
