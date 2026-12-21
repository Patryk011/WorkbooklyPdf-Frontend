export const groupSecret = (secret: string) => secret.match(/.{1,4}/g)?.join(' ') ?? ''
