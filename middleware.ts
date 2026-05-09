import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAuth = !!token;
    const isAuthPage = req.nextUrl.pathname.startsWith("/login") || req.nextUrl.pathname.startsWith("/signup");

    if (isAuthPage) {
      if (isAuth) {
        return NextResponse.redirect(new URL("/user/dashboard", req.url));
      }
      return null;
    }

    if (!isAuth) {
      let from = req.nextUrl.pathname;
      if (req.nextUrl.search) {
        from += req.nextUrl.search;
      }
      return NextResponse.redirect(new URL(`/login?from=${encodeURIComponent(from)}`, req.url));
    }

    // Role-based protection
    if (req.nextUrl.pathname.startsWith("/admin") && token?.role !== "admin") {
      return NextResponse.redirect(new URL("/user/dashboard", req.url));
    }

    return null;
  },
  {
    callbacks: {
      // The middleware function will only be invoked if the authorized callback returns true.
      // We return true here so the middleware function above is ALWAYS called and handles logic.
      authorized: () => true,
    },
  }
);

export const config = {
  matcher: ["/admin/:path*", "/user/:path*", "/login", "/signup"],
};
