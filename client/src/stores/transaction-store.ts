import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { indexedDBStorage } from "../lib/utils";

interface TransactionModalState {
  open: boolean;
  status: "confirm" | "pending" | "success" | "failure";
  amount: string;
  walletAddress: string;
  networkFee: string;
  openModal: (amount: string, walletAddress: string, networkFee: string) => void;
  closeModal: () => void;
  setStatus: (status: TransactionModalState["status"]) => void;
}

export const useTransactionStore = create<TransactionModalState>()(
  persist(
    (set) => ({
      open: false,
      status: "confirm",
      amount: "",
      walletAddress: "",
      networkFee: "",
      openModal: (amount, walletAddress, networkFee) =>
        set({ open: true, status: "confirm", amount, walletAddress, networkFee }),
      closeModal: () => set({ open: false, status: "confirm" }),
      setStatus: (status) => set({ status }),
    }),
    {
      name: "transaction-store",
      storage: createJSONStorage(() => indexedDBStorage),
      partialize: (state) => ({
        amount: state.amount,
        walletAddress: state.walletAddress,
        networkFee: state.networkFee,
      }),
    },
  ),
);
