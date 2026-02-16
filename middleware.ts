import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    // Check if user is trying to access admin routes
    if (req.nextUrl.pathname.startsWith('/admin')) {
      // Check if user has ADMIN role
      if (req.nextauth.token?.role !== 'ADMIN') {
        return NextResponse.rewrite(new URL('/unauthorized', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Allow access to public routes
        const publicRoutes = ['/', '/login', '/signup', '/markets', '/indices', '/news', '/pricing'];
        const { pathname } = req.nextUrl;
        
        if (publicRoutes.includes(pathname) || pathname.startsWith('/api')) {
          return true;
        }

        // For protected routes, require authentication
        if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin')) {
          return !!token;
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};