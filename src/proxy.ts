import { default as middleware } from 'next-auth/middleware';
import type { NextRequest } from 'next/server';

export default function proxy(request: NextRequest, event: any) {
  return middleware(request as any, event);
}

export const config = {
  matcher: ['/dashboard/:path*', '/tasks/:path*'],
};
