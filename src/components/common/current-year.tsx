"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

/**
 * This year. Pages are built ahead of time, so their HTML has the year of the build (`builtIn`); the
 * browser then shows the real one, without a new deploy in January.
 */
export default function CurrentYear({ builtIn }: { builtIn: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => builtIn);
}
