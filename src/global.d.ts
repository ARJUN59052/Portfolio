/// <reference types="vite/client" />

import type Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
  interface Document {
    startViewTransition?: (callback: () => void) => { finished: Promise<void> };
  }
}

export {};
