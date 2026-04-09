import { create } from 'zustand';

interface OrderState {
  status: 'preparing' | 'on_the_way' | 'arrived';
  driverName: string;
  driverRating: string;
  eta: string;
  setStatus: (status: OrderState['status']) => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  status: 'preparing',
  driverName: 'Budi Santoso',
  driverRating: '4.9',
  eta: '15 Min',
  setStatus: (status) => set({ status }),
}));
