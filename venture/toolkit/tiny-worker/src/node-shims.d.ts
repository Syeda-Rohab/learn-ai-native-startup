// Minimal local type declarations for the exact Node 24 built-ins used by tiny-worker.
// Exists ONLY because @types/node is not installed in this offline, $0, zero-node_modules setup.
// Does NOT weaken tsconfig.json strict mode; remove this file if @types/node is later installed.

declare const process: {
  readonly env: Record<string, string | undefined>;
};

interface ImportMeta {
  readonly dirname: string;
}

declare module "node:fs" {
  export function readFileSync(path: string, encoding: "utf-8"): string;
  export function writeFileSync(
    path: string,
    data: string,
    encoding: "utf-8",
  ): void;
}

declare module "node:path" {
  export function resolve(...paths: string[]): string;
}

declare module "node:test" {
  export function describe(
    name: string,
    fn: () => void | Promise<void>,
  ): void;
  export function it(name: string, fn: () => void | Promise<void>): void;
}

declare module "node:assert/strict" {
  const assert: {
    equal<T>(actual: unknown, expected: T, message?: string): void;
    deepEqual<T>(actual: unknown, expected: T, message?: string): void;
    ok(value: unknown, message?: string): asserts value;
    match(value: string, regexp: RegExp, message?: string): void;
    doesNotMatch(value: string, regexp: RegExp, message?: string): void;
    throws(fn: () => unknown, err?: RegExp, message?: string): void;
  };
  export default assert;
}
