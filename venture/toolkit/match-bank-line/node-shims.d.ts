// Minimal local type declarations for Node 24 built-ins used by match.test.ts.
// Exists ONLY because @types/node is not installed in this offline, $0, zero-node_modules setup.
// Does NOT weaken tsconfig.json strict mode.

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
    throws(fn: () => unknown, err?: RegExp, message?: string): void;
  };
  export default assert;
}
