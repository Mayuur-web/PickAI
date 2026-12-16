"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Review, Stack } from "@/lib/types";
import { uid } from "@/lib/utils";

const STORAGE_KEY = "lantern-v1";
const THEME_KEY = "lantern-theme";
export const MAX_COMPARE = 4;

type Theme = "light" | "dark";

interface AtlasState {
  favorites: string[];
  compare: string[];
  reviews: Review[];
  stacks: Stack[];
}

const EMPTY: AtlasState = { favorites: [], compare: [], reviews: [], stacks: [] };

interface AtlasContextValue extends AtlasState {
  ready: boolean;
  theme: Theme;
  toggleTheme: () => void;
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  inCompare: (slug: string) => boolean;
  toggleCompare: (slug: string) => void;
  removeFromCompare: (slug: string) => void;
  clearCompare: () => void;
  addReview: (review: Omit<Review, "id" | "date">) => void;
  addStack: (name: string, description: string, toolSlugs?: string[]) => Stack;
  updateStack: (id: string, patch: Partial<Pick<Stack, "name" | "description" | "toolSlugs">>) => void;
  removeStack: (id: string) => void;
}

const AtlasContext = createContext<AtlasContextValue | null>(null);

export function AtlasProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AtlasState>(EMPTY);
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AtlasState>;
        setState({
          favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
          compare: Array.isArray(parsed.compare) ? parsed.compare : [],
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
          stacks: Array.isArray(parsed.stacks) ? parsed.stacks : [],
        });
      }
    } catch {
      // Ignore broken local data and start clean.
    }
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      const current: Theme = saved === "dark" || saved === "light" ? saved : document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      setTheme(current);
      document.documentElement.dataset.theme = current;
    } catch {
      // Theme stays on the default.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage may be full or blocked. The app still works in memory.
    }
  }, [state, ready]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch {
        // The theme still changes for this visit.
      }
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    setState((s) => ({
      ...s,
      favorites: s.favorites.includes(slug) ? s.favorites.filter((x) => x !== slug) : [...s.favorites, slug],
    }));
  }, []);

  const toggleCompare = useCallback((slug: string) => {
    setState((s) => {
      if (s.compare.includes(slug)) {
        return { ...s, compare: s.compare.filter((x) => x !== slug) };
      }
      if (s.compare.length >= MAX_COMPARE) return s;
      return { ...s, compare: [...s.compare, slug] };
    });
  }, []);

  const removeFromCompare = useCallback((slug: string) => {
    setState((s) => ({ ...s, compare: s.compare.filter((x) => x !== slug) }));
  }, []);

  const clearCompare = useCallback(() => {
    setState((s) => ({ ...s, compare: [] }));
  }, []);

  const addReview = useCallback((review: Omit<Review, "id" | "date">) => {
    const full: Review = {
      ...review,
      id: uid("rev"),
      date: new Date().toISOString().slice(0, 10),
    };
    setState((s) => ({ ...s, reviews: [full, ...s.reviews] }));
  }, []);

  const addStack = useCallback((name: string, description: string, toolSlugs: string[] = []) => {
    const stack: Stack = {
      id: uid("stack"),
      name: name.trim() || "Untitled stack",
      description: description.trim(),
      toolSlugs,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((s) => ({ ...s, stacks: [stack, ...s.stacks] }));
    return stack;
  }, []);

  const updateStack = useCallback(
    (id: string, patch: Partial<Pick<Stack, "name" | "description" | "toolSlugs">>) => {
      setState((s) => ({
        ...s,
        stacks: s.stacks.map((st) => (st.id === id ? { ...st, ...patch } : st)),
      }));
    },
    [],
  );

  const removeStack = useCallback((id: string) => {
    setState((s) => ({ ...s, stacks: s.stacks.filter((st) => st.id !== id) }));
  }, []);

  const value = useMemo<AtlasContextValue>(
    () => ({
      ...state,
      ready,
      theme,
      toggleTheme,
      isFavorite: (slug) => state.favorites.includes(slug),
      toggleFavorite,
      inCompare: (slug) => state.compare.includes(slug),
      toggleCompare,
      removeFromCompare,
      clearCompare,
      addReview,
      addStack,
      updateStack,
      removeStack,
    }),
    [state, ready, theme, toggleTheme, toggleFavorite, toggleCompare, removeFromCompare, clearCompare, addReview, addStack, updateStack, removeStack],
  );

  return <AtlasContext.Provider value={value}>{children}</AtlasContext.Provider>;
}

export function useAtlas() {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error("useAtlas must be used inside AtlasProvider");
  return ctx;
}
