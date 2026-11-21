import preview from '../../../.storybook/preview';

// tailwind for the rosi components
import '../index.css';

import Footer from './Footer';

const meta = preview.meta({
    component: Footer,
});

export default meta;

export const Default = meta.story({
    args: {
        transmissionCount: 42,
    },
});
