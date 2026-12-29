import { createAppStore } from "./createAppStore";

const initialState = {
  step: "home",
  onboardingSeen: null,
  onboardingOpen: false,
  warning: "",
  requestId: null,
  receiptId: null,
};

const useSharePurchaseStore = createAppStore({
  name: "share-purchase-store",
  initialState,
  actions: (set) => ({
    setData: (data) => set(data),
    goHome: () => set({ step: "home", requestId: null, receiptId: null }),
    resetData: () => set(initialState),
  }),
});

export default useSharePurchaseStore;
