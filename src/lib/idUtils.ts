import { getRandom, isSeededRandom } from './randomUtils';

/**
 * Generates a unique ID string.
 *
 * During SEEDED generation (when a deterministic seed is active), uses the
 * seeded PRNG to produce repeatable IDs. This is critical for the seed contract:
 * same seed must produce the exact same character, including item IDs.
 *
 * Outside seeded generation, uses a 3-tier fallback strategy:
 *   1. crypto.randomUUID (modern browsers)
 *   2. crypto.getRandomValues UUIDv4 polyfill (older browsers)
 *   3. Timestamp + PRNG fallback (SSR / test environments)
 */
export const makeId = (): string => {
    if (isSeededRandom()) {
        const bytes = Array.from({ length: 16 }, () => Math.floor(getRandom() * 256));
        bytes[6] = (bytes[6] & 0x0f) | 0x40;
        bytes[8] = (bytes[8] & 0x3f) | 0x80;
        const hex = bytes.map((byte) => byte.toString(16).padStart(2, '0')).join('');
        return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
        const bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
        bytes[8] = (bytes[8] & 0x3f) | 0x80; // variant 1
        const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
        return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }
    // Last-resort fallback (SSR, test runners without crypto)
    return `${Date.now().toString(36)}-${getRandom().toString(36).substring(2, 10)}`;
};


