import preview from '../../../.storybook/preview';

// tailwind for the roci components
import '../index.css';

import AuthPanel from './AuthPanel';

const meta = preview.meta({
    component: AuthPanel,
});

export default meta;

export const Default = meta.story({
    args: {
        originalUrl: '/roci/lowsky/gh-dashboard-relay',
    },
});
