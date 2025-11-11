# Vitest Subpath import alias bug

Vitest does not process Subpath import conditions.

Say we have sub path import with conditions.

```json
  "imports": {
    "#my-lib": {
      "bun": "./lib/bun_lib.js",
      "import": "./lib/node_lib.js" 
    }
  },
```

And we run with NodeJS

```log
npx vitest run 

 RUN  v4.0.8 /Users/nazar/Hub/Lodestar/dev/vitest-import-alias

stdout | test/index.test.js > test > add
sum from node

 ✓ test/index.test.js (1 test) 1ms
   ✓ test (1)
     ✓ add 1ms

 Test Files  1 passed (1)
      Tests  1 passed (1)
```

And if we run with Bun.

```log
bun x --bun vitest run 

 RUN  v4.0.8 /Users/nazar/Hub/Lodestar/dev/vitest-import-alias

stdout | test/index.test.js > test > add
sum from node

 ✓ test/index.test.js (1 test) 3ms
   ✓ test (1)
     ✓ add 2ms

 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  09:42:28
```
