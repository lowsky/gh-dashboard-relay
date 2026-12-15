import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import NextTopLoader from 'nextjs-toploader';
import { Flex } from '@chakra-ui/react';

import ChakraUIWrapper from './ChakraUIWrapper';

// Import global styles
import './index.css';

export const metadata: Metadata = {
    title: 'GH branch dashboard',
    icons: '/favicon.ico',
};
export const viewport: Viewport = {
    colorScheme: 'dark light',
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            style={
                // avoid annoying flashing on reloading the page while develop
                {
                    backgroundColor: '#000',
                }
            }>
            <body>
                <noscript>You need to enable JavaScript to run this app.</noscript>
                <NextTopLoader />
                <ChakraUIWrapper>
                    <Flex p={4} direction="column">
                        {children}
                    </Flex>
                </ChakraUIWrapper>
            </body>
        </html>
    );
}
