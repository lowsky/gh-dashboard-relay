import preview from '../../../../.storybook/preview';

// tailwind for the rosi components
import '../../index.css';

import SignalPanel from './SignalPanel';

const meta = preview.meta({
    component: SignalPanel,
});

export default meta;

/** No props: the simulated, wobbling signal. */
export const Simulated = meta.story({
    args: {},
});

/** Real value, e.g. the remaining GitHub core rate limit. */
export const RealStrength = meta.story({
    args: {
        strength: 62,
    },
});
