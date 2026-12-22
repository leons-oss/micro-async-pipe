# micro-async-pipe

> Typed, zero-dependency TypeScript helper library for async pipe (a92f26).

## Overview

A strongly-typed, tree-shakeable collection of `async-pipe` helpers (`v1.4.1`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@leons-oss/micro-async-pipe";

const batches = chunk(["echo", "charlie", "pulse"], 4);
const cleaned = compact(["echo", null, "charlie", undefined]);
const tags = unique(["echo", "echo", "pulse"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

BSD-3-Clause © 2026 leons-oss
