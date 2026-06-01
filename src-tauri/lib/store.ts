import { create } from "zustand";

interface Account {
  email: string;
  name: string;
  picture?: string;
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

interface AppStore {
  account: Account | null;
  setAccount: (account: Account) => void;
  clearAccount: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  account: null,
  setAccount: (account) => set({ account }),
  clearAccount: () => set({ account: null }),
}));
