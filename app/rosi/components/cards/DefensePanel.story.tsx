import preview from '../../../../.storybook/preview';

// tailwind for the rosi components
import '../../index.css';

import DefensePanel from './DefensePanel';

const meta = preview.meta({
    component: DefensePanel,
});

export default meta;

/** No props: interactive buttons starting at "secure". */
export const Simulated = meta.story({
    args: {},
});

/** Real CI state: open pulls with failing/unstable checks. */
export const Alert = meta.story({
    args: {
        status: 'warning',
    },
});
