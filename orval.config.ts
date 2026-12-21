import { defineConfig } from 'orval'

const input = './api/openapi.yaml'

export default defineConfig({
  client: {
    input,
    output: {
      client: 'react-query',
      httpClient: 'fetch',
      clean: true,
      mode: 'tags-split',
      target: './src/api/generated/client.ts',
      schemas: './src/api/generated/model',
      override: {
        fetch: { includeHttpResponseReturnType: false },
        mutator: { path: './src/api/request/request.ts', name: 'request' },
        query: { version: 5 },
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
