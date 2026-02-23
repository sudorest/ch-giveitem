import { create } from 'zustand';

export interface OnlinePlayer {
    id: number;
    name: string;
}

export interface ItemEntry {
    name: string;
    label: string;
}

interface AdminMenuState {
    items: ItemEntry[];
    players: OnlinePlayer[];
    loading: boolean;
    error: string | null;

    selectedPlayerId: number | null;
    selectedItem: string | null;
    count: number;

    setData: (items: ItemEntry[], players: OnlinePlayer[]) => void;
    setLoading: (v: boolean) => void;
    setError: (msg: string | null) => void;
    setSelectedPlayer: (id: number | null) => void;
    setSelectedItem: (name: string | null) => void;
    setCount: (n: number) => void;
    reset: () => void;
}

const useAdminMenuStore = create<AdminMenuState>((set) => ({
    items: [],
    players: [],
    loading: false,
    error: null,
    selectedPlayerId: null,
    selectedItem: null,
    count: 1,

    setData: (items, players) => set({ items, players, loading: false, error: null }),
    setLoading: (v) => set({ loading: v }),
    setError: (msg) => set({ error: msg, loading: false }),
    setSelectedPlayer: (id) => set({ selectedPlayerId: id }),
    setSelectedItem: (name) => set({ selectedItem: name }),
    setCount: (n) => set({ count: n }),
    reset: () => set({ selectedPlayerId: null, selectedItem: null, count: 1 }),
}));

export default useAdminMenuStore;
