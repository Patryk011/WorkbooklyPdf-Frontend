import { defineConfig } from '@hey-api/openapi-ts'

export default defineConfig({
  input: './api/openapi.json',
  output: { path: './src/api/generated', entryFile: false },
  plugins: [
    {
      name: '@hey-api/client-fetch',
      baseUrl: false,
      runtimeConfigPath: '@/api/request/request',
      throwOnError: true,
    },
    '@hey-api/typescript',
    { name: '@hey-api/sdk', responseStyle: 'data' },
    { name: 'zod', requests: false, responses: false },
  ],
})
