import { Select } from '@mantine/core';
import { useMemo } from 'react';
import { ItemEntry } from '../../stores/adminMenuStore';

interface ItemSearchProps {
    items: ItemEntry[];
    value: string | null;
    onChange: (value: string | null) => void;
}

export function ItemSearch({ items, value, onChange }: ItemSearchProps) {
    const data = useMemo(
        () =>
            items.map((item) => ({
                value: item.name,
                label: `${item.label} (${item.name})`,
            })),
        [items]
    );

    return (
        <Select
            label="Item"
            placeholder="Search for an item..."
            data={data}
            value={value}
            onChange={onChange}
            searchable
            clearable
            nothingFoundMessage="No items found"
            maxDropdownHeight={240}
        />
    );
}
