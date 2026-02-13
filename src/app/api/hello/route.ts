import { NextResponse } from 'next/server';
import { validateProof } from '@/lib/pow';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const proof = searchParams.get('proof');

  if (!(await validateProof(proof))) {
    return NextResponse.json({ error: 'Access Denied. Missing valid proof.' }, { status: 403 });
  }

  return NextResponse.json({ message: 'Hello World' });
  
  // NOTE: If you want to redirect the browser to this JSON endpoint from /challenge, 
  // you would need to change where /challenge redirects to.
}
