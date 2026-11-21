import preview from '../../../.storybook/preview';

// tailwind for the rosi components
import '../index.css';

import ErrorPanel from './ErrorPanel';

const meta = preview.meta({
    component: ErrorPanel,
});

export default meta;

export const NoSuchRepository = meta.story({
    args: {
        message: 'NO SUCH REPOSITORY: "lowsky/definitely-not-a-repo"',
        backHref: '/rosi/lowsky',
    },
});

export const RateLimit = meta.story({
    args: {
        message: 'GITHUB RATE LIMIT REACHED – AUTHENTICATE OR WAIT FOR THE RESET',
        backHref: '/rosi',
        backLabel: 'BACK TO HQ',
    },
});
