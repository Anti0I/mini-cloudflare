import { POW_CONSTANTS } from './constants';

const TIME_BUCKET_MS = 10 * 1000; // 10 seconds

export function getCurrentBase(): string {
  const bucket = Math.floor(Date.now() / TIME_BUCKET_MS);
  return `${POW_CONSTANTS.BASE}-${bucket}`;
}

export function getPreviousBase(): string {
  const bucket = Math.floor(Date.now() / TIME_BUCKET_MS) - 1;
  return `${POW_CONSTANTS.BASE}-${bucket}`;
}

/**
 * Generates valid bases for verification (Current and Previous to allow for network delay)
 */
export function getValidBases(): string[] {
  return [getCurrentBase(), getPreviousBase()];
}
