import { Select } from '@mantine/core';
import { OnlinePlayer } from '../../stores/adminMenuStore';

interface PlayerSelectProps {
    players: OnlinePlayer[];
    value: string | null;
    onChange: (value: string | null) => void;
}

export function PlayerSelect({ players, value, onChange }: PlayerSelectProps) {
    const data = players.map((p) => ({
        value: String(p.id),
        label: `[${p.id}] ${p.name}`,
    }));

    return (
        <Select
            label="Target Player"
            placeholder="Select a player"
            data={data}
            value={value}
            onChange={onChange}
            searchable
            clearable
            nothingFoundMessage="No players online"
        />
    );
}
