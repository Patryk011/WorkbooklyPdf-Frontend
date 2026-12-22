export type TSaveStatus = { kind: 'error' } | { kind: 'idle' } | { kind: 'saved'; savedAt: string } | { kind: 'saving' }
