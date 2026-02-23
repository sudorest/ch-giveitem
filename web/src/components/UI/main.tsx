import { Flex, Transition } from '@mantine/core';
import { useNuiEvent } from '../../hooks/useNuiEvent';
import useAppVisibilityStore from '../../stores/appVisibilityStore';
import { AdminMenu } from './AdminMenu';

export function UI() {
    const { showApp, setVisibility } = useAppVisibilityStore();

    useNuiEvent<boolean>('UPDATE_VISIBILITY', (data) => {
        setVisibility(data);
    });

    return (
        <Transition mounted={showApp} transition="fade" duration={400} timingFunction="ease">
            {(transStyles) => (
                <Flex
                    pos="fixed"
                    w="100vw"
                    h="100vh"
                    style={{
                        ...transStyles,
                        pointerEvents: showApp ? 'all' : 'none',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <AdminMenu />
                </Flex>
            )}
        </Transition>
    );
}
