import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { BackgroundImage, MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import React from 'react';
import theme from '../theme';
import { isEnvBrowser } from '../utils/misc';
import { UI } from './UI/main';
import './App.css';

const App: React.FC = () => {
    return (
        <MantineProvider theme={theme} defaultColorScheme="dark">
            <Notifications position="top-right" />
            <Wrapper>
                <UI />
            </Wrapper>
        </MantineProvider>
    );
};

export default App;

function Wrapper({ children }: { children: React.ReactNode }) {
    return isEnvBrowser() ? (
        <BackgroundImage
            w="100vw"
            h="100vh"
            style={{ overflow: 'hidden' }}
            src="https://i.imgur.com/kiK65kg.jpeg"
        >
            {children}
        </BackgroundImage>
    ) : (
        <>{children}</>
    );
}
