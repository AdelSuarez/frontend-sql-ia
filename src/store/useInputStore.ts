import { create } from "zustand";

interface IInput {
  input: string;
  setInput: (text: string) => void;
  clearInput: () => void;
}

export const useInputStore = create<IInput>((set) => ({
  input: "",
  setInput: (newText: string) => set({ input: newText }),
  clearInput: () =>
    set({
      input: "",
    }),
}));
