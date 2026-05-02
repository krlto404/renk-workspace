// Storage adapter: localStorage for Vercel, window.storage for Claude artifacts
const isArtifact = typeof window !== 'undefined' && window.storage;

export const store = {
  async get(key, shared) {
    if (isArtifact) {
      try { return await window.storage.get(key, shared); } catch { return null; }
    }
    const v = localStorage.getItem(key);
    return v ? { value: v } : null;
  },
  async set(key, value, shared) {
    if (isArtifact) {
      try { return await window.storage.set(key, value, shared); } catch { return null; }
    }
    localStorage.setItem(key, value);
    return { value };
  }
};
