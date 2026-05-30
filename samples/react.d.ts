declare module "react" {
  export type ReactNode = unknown;

  export function useMemo<T>(factory: () => T, deps: unknown[]): T;
  export function useState<T>(initial: T): [T, (next: T) => void];

  const React: unknown;
  export default React;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elementName: string]: Record<string, unknown>;
  }
}
