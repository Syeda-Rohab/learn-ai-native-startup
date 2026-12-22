// Minimal local type declarations for Node 24 built-ins and Fetch globals used offline.
// Exists ONLY because @types/node and @cloudflare/workers-types are not installed ($0 / zero node_modules).
// Does NOT weaken tsconfig.json strict mode.

declare const process: {
  readonly env: Record<string, string | undefined>;
  exit(code?: number): never;
};

interface Headers {
  get(name: string): string | null;
}

interface Request {
  readonly url: string;
  readonly headers: Headers;
}

declare const Request: {
  new (
    url: string,
    init?: { headers?: Record<string, string> },
  ): Request;
};

interface Response {
  readonly status: number;
  json(): Promise<unknown>;
}

declare const Response: {
  new (
    body: string,
    init?: { status?: number; headers?: Record<string, string> },
  ): Response;
};

interface URL {
  readonly pathname: string;
}

declare const URL: {
  new (url: string): URL;
};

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
  };
  export default assert;
}
