import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { validateProof } from '@/lib/pow';

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  
  // LOG: Middleware checking
  // console.log(`[Middleware] Checking ${pathname}`);

  const proof = searchParams.get('proof');
  const isValid = await validateProof(proof);

  if (!isValid) {
      if (pathname.startsWith('/protected')) {
           return NextResponse.redirect(new URL('/challenge', request.url));
      }
      return NextResponse.json({ error: 'Access Denied (Middleware)' }, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/protected/:path*', '/api/hello/:path*'],
};
