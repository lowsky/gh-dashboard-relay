import preview from '../../../.storybook/preview';

// tailwind for the rosi components
import '../index.css';

import AuthPanel from './AuthPanel';

const meta = preview.meta({
    component: AuthPanel,
});

export default meta;

export const Default = meta.story({
    args: {
        originalUrl: '/rosi/lowsky/gh-dashboard-relay',
    },
});
