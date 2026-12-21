export const saveDelay = 800
export const retryDelay = 5000

// Outlives the component, so answers that failed to save are sent after signing in again.
export const pendingAnswers = new Map<string, Map<string, string>>()
