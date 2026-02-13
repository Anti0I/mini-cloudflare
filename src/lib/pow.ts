import { POW_CONSTANTS } from './constants';
import { getValidBases } from './base';

export async function validateProof(proof: string | number | undefined | null): Promise<boolean> {
  if (!proof) return false;
  
  const x = typeof proof === 'string' ? parseInt(proof, 10) : proof;
  if (isNaN(x)) return false;

  const bases = getValidBases();
  
  // Check if proof is valid for ANY of the valid bases (Current or Previous)
  for (const base of bases) {
      const message = base + x;
      
      // Use Web Crypto API (supported in Edge Runtime and Node 18+)
      const encoder = new TextEncoder();
      const data = encoder.encode(message);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      
      // Convert ArrayBuffer to Hex String
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      
      if (hashHex.startsWith('0'.repeat(POW_CONSTANTS.DIFFICULTY))) {
          return true;
      }
  }
  
  return false;
}
