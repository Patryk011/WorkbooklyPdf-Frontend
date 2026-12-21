import { defineConfig } from 'orval'

const input = './api/openapi.yaml'

export default defineConfig({
  client: {
    input,
    output: {
      client: 'fetch',
      clean: true,
      mode: 'tags-split',
      target: './src/api/generated/client.ts',
      schemas: './src/api/generated/model',
      override: {
        fetch: { includeHttpResponseReturnType: false },
        mutator: { path: './src/api/request/request.ts', name: 'request' },
      },
    },
  },
  zod: {
    input,
    output: {
      client: 'zod',
      mode: 'single',
      target: './src/api/generated/schemas.zod.ts',
    },
  },
})
