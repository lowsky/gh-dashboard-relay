import preview from '../../../.storybook/preview';

// tailwind for the roci components
import '../index.css';

import ErrorPanel from './ErrorPanel';

const meta = preview.meta({
    component: ErrorPanel,
});

export default meta;

export const NoSuchRepository = meta.story({
    args: {
        message: 'NO SUCH REPOSITORY: "lowsky/definitely-not-a-repo"',
        backHref: '/roci/lowsky',
    },
});

export const RateLimit = meta.story({
    args: {
        message: 'GITHUB RATE LIMIT REACHED – AUTHENTICATE OR WAIT FOR THE RESET',
        backHref: '/roci',
        backLabel: 'BACK TO HQ',
    },
});
