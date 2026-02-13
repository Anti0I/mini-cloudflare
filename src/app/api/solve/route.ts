import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { POW_CONSTANTS } from '@/lib/constants';
import { getValidBases } from '@/lib/base';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { x, base } = body; // now receiving base

    if (typeof x !== 'number' || typeof base !== 'string') {
      return NextResponse.json({ success: false, error: 'Invalid input' }, { status: 400 });
    }

    // Verify if the base sent by client is still valid (current or prev)
    const validBases = getValidBases();
    if (!validBases.includes(base)) {
         return NextResponse.json({ success: false, error: 'Base expired' }, { status: 403 });
    }

    const message = base + x; 
    // ... hash calc using provided base
    const hash = crypto.createHash('sha256').update(message).digest('hex');
    
    // VISUAL PROOF: Server logs what it is checking
    console.log(`[Server Verify] Client sent ${x} for base ${base}. Hash calculated: ${hash}`);

    const prefix = '0'.repeat(POW_CONSTANTS.DIFFICULTY);
    
    if (hash.startsWith(prefix)) {
      // Return proof (X) AND base? No, just X is proof if server can verify it.
      // But protected verification needs to know WHICH base matched if only X is provided.
      // In validateProof (lib/pow.ts), we check ALL valid bases. So just X is enough as proof.
      return NextResponse.json({ success: true, proof: x });
    } else {
// ...
      return NextResponse.json({ success: false, error: 'Invalid solution' }, { status: 403 });
    }
  } catch (e) {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}
