import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ExchangeResponse, Rate } from '../service/exchangeAPI';

type CurrencyState = {
  baseCurrency: string;
  hasHydrated: boolean;
  exchangeInfo: ExchangeResponse | null;
  isLoading: boolean;
  isError: string | null;
  rates: Rate[];
  setBaseCurrency: (currency: string) => void;
  setHasHydrated: (state: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  setIsError: (error: string | null) => void;
  setExchangeInfo: (info: ExchangeResponse | null) => void;
  setRates: (rates: Rate[]) => void;
};

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      baseCurrency: '',
      hasHydrated: false,
      isLoading: false,
      exchangeInfo: null,
      isError: null,
      rates: [],
      setBaseCurrency: (currency) => set({ baseCurrency: currency }),
      setHasHydrated: (state) => set({ hasHydrated: state }),
      setIsError: (state) => set({ isError: state }),
      setExchangeInfo: (state) => set({ exchangeInfo: state }),
      setIsLoading: (state) => set({ isLoading: state }),
      setRates: (rates) => set({ rates }),
    }),
    {
      name: 'currency-storage',
      partialize: (state) => ({ baseCurrency: state.baseCurrency }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
