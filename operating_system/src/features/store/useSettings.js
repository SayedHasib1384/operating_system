import { create } from "zustand";

 const useSettings = create((set) => ({
    settings: false,
    setSettings: (currentValue) => set((state) => ({settings: currentValue})),
 }))

 export default useSettings