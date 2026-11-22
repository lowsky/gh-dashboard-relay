import preview from '../../../.storybook/preview';

// tailwind for the roci components
import '../index.css';

import PRForm from './PRForm';
import { mockPullRequests } from './mockPullRequests';

const meta = preview.meta({
    component: PRForm,
});

export default meta;

export const NewTransmission = meta.story({
    args: {
        pr: null,
        onClose: () => undefined,
        onSave: async () => undefined,
    },
});

export const EditTransmission = meta.story({
    args: {
        pr: mockPullRequests[0],
        onClose: () => undefined,
        onSave: async () => undefined,
    },
});
