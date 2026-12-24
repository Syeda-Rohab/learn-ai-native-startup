// Minimal Step 6-only type augmentations for Node 24 built-ins used by eval-runner.ts & step6-eval.test.ts.
// Keeps Step 2's frozen src/node-shims.d.ts untouched while maintaining strict `tsc --noEmit`.
// Remove if @types/node is installed later.

interface ImportMeta {
  readonly url: string;
}

declare module "node:fs" {
  export function mkdtempSync(prefix: string): string;
  export function rmSync(
    path: string,
    options?: { recursive?: boolean; force?: boolean },
  ): void;
}

declare module "node:path" {
  export function join(...paths: string[]): string;
}

declare module "node:url" {
  export function fileURLToPath(url: string): string;
}

declare module "node:module" {
  export function createRequire(
    filename: string,
  ): (id: string) => unknown;
}

declare module "node:os" {
  export function tmpdir(): string;
}
