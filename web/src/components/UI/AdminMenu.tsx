import {
    Button,
    Card,
    Divider,
    Group,
    Loader,
    NumberInput,
    Stack,
    Text,
    Title,
    useMantineTheme,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useEffect } from 'react';
import { useNuiEvent } from '../../hooks/useNuiEvent';
import useAdminMenuStore, { ItemEntry, OnlinePlayer } from '../../stores/adminMenuStore';
import { fetchNui } from '../../utils/fetchNui';
import { isEnvBrowser } from '../../utils/misc';
import { ItemSearch } from './ItemSearch';
import { PlayerSelect } from './PlayerSelect';

interface GiveItemResult {
    success: boolean;
    message: string;
}

interface ItemsAndPlayersData {
    items: ItemEntry[];
    players: OnlinePlayer[];
}

const MOCK_DATA: ItemsAndPlayersData = {
    items: [
        { name: 'water', label: 'Water' },
        { name: 'bread', label: 'Bread' },
        { name: 'weapon_pistol', label: 'Pistol' },
    ],
    players: [
        { id: 1, name: 'Admin Player' },
        { id: 2, name: 'Test Player' },
    ],
};

export function AdminMenu() {
    const theme = useMantineTheme();
    const {
        items,
        players,
        loading,
        selectedPlayerId,
        selectedItem,
        count,
        setData,
        setLoading,
        setError,
        setSelectedPlayer,
        setSelectedItem,
        setCount,
        reset,
    } = useAdminMenuStore();

    useEffect(() => {
        setLoading(true);
        fetchNui<ItemsAndPlayersData>(
            'getItemsAndPlayers',
            {},
            { data: MOCK_DATA, delay: 300 }
        )
            .then((data) => {
                if (data) setData(data.items, data.players);
                else setError('Failed to load data.');
            })
            .catch(() => setError('Failed to load data.'));
    }, []);

    useEffect(() => {
        if (!isEnvBrowser()) return;

        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleClose();
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    useNuiEvent<GiveItemResult>('giveItemResult', (result) => {
        notifications.show({
            title: result.success ? 'Success' : 'Error',
            message: result.message,
            color: result.success ? 'green' : 'red',
            autoClose: 4000,
        });
        if (result.success) reset();
    });

    const handleClose = () => {
        fetchNui('hideApp', {}, { data: true });
        reset();
    };

    const handleSubmit = () => {
        if (!selectedPlayerId || !selectedItem || count < 1) {
            notifications.show({
                title: 'Validation Error',
                message: 'Please select a player, item, and valid quantity.',
                color: 'orange',
                autoClose: 3000,
            });
            return;
        }

        fetchNui(
            'giveItem',
            { targetId: selectedPlayerId, item: selectedItem, count },
            { data: true }
        );
    };

    return (
        <Card
            p="xl"
            style={{
                backgroundColor: theme.colors.dark[8],
                borderRadius: theme.radius.md,
                width: '420px',
                border: `1px solid ${theme.colors.dark[5]}`,
            }}
        >
            <Stack gap="md">
                <Group justify="space-between" align="center">
                    <Title order={4} c="white">
                        Chloe Scripts — Give Item
                    </Title>
                    <Button
                        variant="subtle"
                        color="gray"
                        size="xs"
                        onClick={handleClose}
                    >
                        ✕
                    </Button>
                </Group>

                <Divider color={theme.colors.dark[5]} />

                {loading ? (
                    <Group justify="center" py="md">
                        <Loader size="sm" />
                        <Text c="dimmed" size="sm">
                            Loading...
                        </Text>
                    </Group>
                ) : (
                    <Stack gap="sm">
                        <PlayerSelect
                            players={players}
                            value={selectedPlayerId !== null ? String(selectedPlayerId) : null}
                            onChange={(val) =>
                                setSelectedPlayer(val !== null ? Number(val) : null)
                            }
                        />

                        <ItemSearch
                            items={items}
                            value={selectedItem}
                            onChange={setSelectedItem}
                        />

                        <NumberInput
                            label="Quantity"
                            placeholder="1"
                            min={1}
                            max={1000}
                            value={count}
                            onChange={(val) => setCount(Number(val) || 1)}
                        />

                        <Button
                            mt="xs"
                            fullWidth
                            onClick={handleSubmit}
                            disabled={!selectedPlayerId || !selectedItem}
                        >
                            Give Item
                        </Button>
                    </Stack>
                )}
            </Stack>
        </Card>
    );
}
