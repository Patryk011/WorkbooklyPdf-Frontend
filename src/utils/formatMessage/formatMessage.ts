export const formatMessage = (message: string, values: Record<string, number | string>) =>
  message.replace(/\{(\w+)\}/g, (placeholder, name: string) => String(values[name] ?? placeholder))
