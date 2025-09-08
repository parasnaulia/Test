import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { slice1 } from "./slice1";
import { slice2 } from "./slice2";

export const useAppStore = create(
  immer((set, get) => ({
    slice1: slice1(set, get),
    slice2: slice2(set, get),
  }))
);
