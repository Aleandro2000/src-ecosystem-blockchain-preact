import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { indexedDBStorage } from "../lib/utils";

export interface OnboardingData {
  companyName: string;
  registrationNumber: string;
  country: string;
  email: string;
  kycFile: string | null;
  kybFile: string | null;
  walletAddress: string;
  walletNetwork: string;
}

interface OnboardingState {
  step: number;
  data: OnboardingData;
  errors: Partial<Record<keyof OnboardingData, string>>;
  status: "idle" | "loading" | "success" | "error";
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setField: <K extends keyof OnboardingData>(key: K, value: OnboardingData[K]) => void;
  setError: (key: keyof OnboardingData, msg: string) => void;
  clearErrors: () => void;
  setStatus: (status: OnboardingState["status"]) => void;
  reset: () => void;
}

const initialData: OnboardingData = {
  companyName: "",
  registrationNumber: "",
  country: "",
  email: "",
  kycFile: null,
  kybFile: null,
  walletAddress: "",
  walletNetwork: "ethereum",
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      step: 0,
      data: { ...initialData },
      errors: {},
      status: "idle",
      setStep: (step) => set({ step }),
      nextStep: () => set((s) => ({ step: Math.min(s.step + 1, 3) })),
      prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 0) })),
      setField: (key, value) =>
        set((s) => ({ data: { ...s.data, [key]: value }, errors: { ...s.errors, [key]: undefined } })),
      setError: (key, msg) => set((s) => ({ errors: { ...s.errors, [key]: msg } })),
      clearErrors: () => set({ errors: {} }),
      setStatus: (status) => set({ status }),
      reset: () => set({ step: 0, data: { ...initialData }, errors: {}, status: "idle" }),
    }),
    {
      name: "onboarding-store",
      storage: createJSONStorage(() => indexedDBStorage),
      partialize: (state) => ({
        step: state.step,
        data: state.data,
        status: state.status,
      }),
    },
  ),
);
