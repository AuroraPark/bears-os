const CHUNK_SIZE = 2800;
const MAX_AGE_SEC = 60 * 60 * 24 * 30; // 30 days

function getCookieDomainAttr(): string {
  if (typeof window === 'undefined') return '';
  const host = window.location.hostname.toLowerCase();
  if (host === 'hustledoo.kr' || host.endsWith('.hustledoo.kr')) {
    return '; domain=.hustledoo.kr';
  }
  return '';
}

function getSecureAttr(): string {
  if (typeof window === 'undefined') return '';
  return window.location.protocol === 'https:' ? '; Secure' : '';
}

function readRawCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const target = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(target)) {
      return decodeURIComponent(trimmed.slice(target.length));
    }
  }
  return null;
}

function writeRawCookie(name: string, value: string, maxAge: number): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; path=/${getCookieDomainAttr()}${getSecureAttr()}; SameSite=Lax; max-age=${maxAge}`;
}

function deleteChunkedCookies(key: string): void {
  writeRawCookie(key, '', 0);
  for (let i = 0; i < 12; i++) {
    if (readRawCookie(`${key}.${i}`) !== null) {
      writeRawCookie(`${key}.${i}`, '', 0);
    }
  }
}

export const sharedHustledooStorage = {
  getItem(key: string): string | null {
    // 1. Try chunked cross-subdomain cookie first
    const chunks: string[] = [];
    for (let i = 0; i < 12; i++) {
      const part = readRawCookie(`${key}.${i}`);
      if (part === null) break;
      chunks.push(part);
    }
    if (chunks.length > 0) {
      return chunks.join('');
    }
    const single = readRawCookie(key);
    if (single !== null) return single;

    // 2. Fallback to localStorage (and migrate to shared cookie if present)
    try {
      const local = window.localStorage.getItem(key);
      if (local) {
        sharedHustledooStorage.setItem(key, local);
      }
      return local;
    } catch {
      return null;
    }
  },

  setItem(key: string, value: string): void {
    deleteChunkedCookies(key);
    for (let i = 0; i * CHUNK_SIZE < value.length; i++) {
      const slice = value.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
      writeRawCookie(`${key}.${i}`, slice, MAX_AGE_SEC);
    }
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // ignore
    }
  },

  removeItem(key: string): void {
    deleteChunkedCookies(key);
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  },
};
