import preview from '../../../../.storybook/preview';

// tailwind for the roci components
import '../../index.css';

import DashboardLayout from './DashboardLayout';

const meta = preview.meta({
    component: DashboardLayout,
});

export default meta;

/** The full bridge shape with placeholder regions. */
export const Default = meta.story({
    args: {
        header: 'HEADER',
        leftSidebar: 'LEFT',
        main: 'MAIN',
        rightSidebar: 'RIGHT',
        footer: 'FOOTER',
    },
});
