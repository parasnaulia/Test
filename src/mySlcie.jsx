// 📁 hooks/useZustandSliceSelector.js
import { useShallow } from "zustand/react/shallow";
import { useAppStore } from "./store/useAppStore";

export const mySlice = (sliceName, keys = []) => {
  return useAppStore(
    useShallow((state) => {
      const slice = state[sliceName];
      if (!slice) {
        throw new Error(`Slice '${sliceName}' not found in Zustand store`);
      }

      const selected = {};
      for (const key of keys) {
        selected[key] = slice[key];
      }

      return selected;
    })
  );
};
