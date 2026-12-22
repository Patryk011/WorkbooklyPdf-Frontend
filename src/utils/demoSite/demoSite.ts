// The public demo (vite --mode demo) has no backend: mock/browser.mjs answers the API and there is no login.
export const isDemoSite = import.meta.env.MODE === 'demo'
