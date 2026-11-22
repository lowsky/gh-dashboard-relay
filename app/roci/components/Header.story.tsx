import preview from '../../../.storybook/preview';

// tailwind for the roci components
import '../index.css';

import Header from './Header';

const meta = preview.meta({
    component: Header,
});

export default meta;

/** No props: the fictional Rocinante registry. */
export const Simulated = meta.story({
    args: {},
});

/** Real repository in the registry line. */
export const RealRepository = meta.story({
    args: {
        title: 'gh-dashboard-relay',
        sub: 'REGISTRY: lowsky/gh-dashboard-relay // MERGE CONTROL',
    },
});
