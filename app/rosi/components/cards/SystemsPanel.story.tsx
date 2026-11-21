import preview from '../../../../.storybook/preview';

// tailwind for the rosi components
import '../../index.css';

import SystemsPanel from './SystemsPanel';

const meta = preview.meta({
    component: SystemsPanel,
});

export default meta;

/** No props: the default fictional systems. */
export const Simulated = meta.story({
    args: {},
});

/** Real values derived from the GitHub fetch. */
export const RealSystems = meta.story({
    args: {
        systems: [
            { name: 'API', val: 'NOMINAL', color: 'text-green-400' },
            { name: 'CI GRID', val: 'ALERT', color: 'text-orange-400' },
            { name: 'CARGO', val: '42 PULLS', color: 'text-amber-400/80' },
            { name: 'NAV', val: '17 BRANCHES', color: 'text-amber-400/80' },
        ],
    },
});
