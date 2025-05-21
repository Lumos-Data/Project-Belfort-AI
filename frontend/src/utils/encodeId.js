import baseX from 'base-x';

const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const base62 = baseX(BASE62);

export function encodeUserId(userId) {
  const bytes = new TextEncoder().encode(userId);
  return base62.encode(bytes);
}
