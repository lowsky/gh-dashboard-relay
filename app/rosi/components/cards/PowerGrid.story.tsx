import preview from '../../../../.storybook/preview';

// tailwind for the rosi components
import '../../index.css';

import PowerGrid from './PowerGrid';

const meta = preview.meta({
    component: PowerGrid,
});

export default meta;

/** No props: the simulated grid levels. */
export const Simulated = meta.story({
    args: {},
});

/** Real values, e.g. GitHub core + search rate limits. */
export const RealLevels = meta.story({
    args: {
        primary: 37,
        backup: 82,
    },
});
