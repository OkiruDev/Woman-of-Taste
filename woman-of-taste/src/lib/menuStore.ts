import { useSyncExternalStore } from "react";

/** Open/closed state of the full-screen mobile menu, shared by the top bar and the bottom tab bar. */
let open = false;
const subs = new Set<() => void>();

export const menuStore = {
  get: () => open,
  set: (v: boolean) => {
    if (v === open) return;
    open = v;
    subs.forEach((f) => f());
  },
  subscribe: (f: () => void) => {
    subs.add(f);
    return () => {
      subs.delete(f);
    };
  },
};

export function useMobileMenu() {
  const isOpen = useSyncExternalStore(menuStore.subscribe, menuStore.get, () => false);
  return [isOpen, menuStore.set] as const;
}
