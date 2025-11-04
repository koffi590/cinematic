import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const role = req.cookies.get('role')?.value;
  const token = req.cookies.get('token')?.value;
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/admin')) {
    if (!token) {
      // If not connected, redirect on login
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }

    if (role !== 'admin') {
      // If connected but not admin, redirect on home
      return NextResponse.redirect(new URL('/', req.url));
    }
  }

  if (pathname.startsWith('/profile')) {
    if (!token) {
      // If not connected, redirect on login
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }
  }

  if (pathname.startsWith('/profile')) {
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }
  }

  console.log('Middleware triggered for:', pathname, { role, token });

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/profile/:path*'],
};
