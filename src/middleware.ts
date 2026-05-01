import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

// Route protection configuration
const protectedRoutes = ['/dashboard', '/products', '/pos', '/customers', '/suppliers', '/purchases', '/inventory', '/reports', '/settings'];
const authRoutes = ['/login', '/register', '/forgot-password'];

// Role-based access control matrix
const rolePermissions: Record<string, string[]> = {
  SUPER_ADMIN: protectedRoutes,
  ADMIN: ['/dashboard', '/products', '/pos', '/customers', '/reports', '/settings'],
  CASHIER: ['/pos', '/dashboard'],
  INVENTORY_MANAGER: ['/dashboard', '/inventory', '/products', '/suppliers', '/purchases', '/reports'],
};

export default auth(async (req) => {
  const { pathname } = req.nextUrl;
  const session = await auth();
  const isAuthenticated = !!session;
  const userRole = session?.user?.role;

  // Allow public routes
  const isPublicRoute = pathname === '/' || pathname.startsWith('/api/') || pathname.startsWith('/_next/') || pathname.startsWith('/static/');
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Handle auth routes (login, register)
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
  if (isAuthRoute) {
    // Redirect to dashboard if already authenticated
    if (isAuthenticated) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }
    return NextResponse.next();
  }

  // Handle protected routes
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));
  if (isProtectedRoute) {
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Check role-based permissions
    if (userRole && rolePermissions[userRole]) {
      const allowedRoutes = rolePermissions[userRole];
      const hasAccess = allowedRoutes.some((route) => pathname.startsWith(route));

      if (!hasAccess) {
        // Redirect to dashboard if no permission
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|$).*)'],
};
