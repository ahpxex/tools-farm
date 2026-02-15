import { atom } from "jotai";
import type { Category } from "./types";

export const searchQueryAtom = atom("");
export const selectedCategoryAtom = atom<Category | null>(null);
