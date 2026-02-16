import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';


export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const path = req.nextUrl.pathname;

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            res.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  /* ==========================
     1️⃣ AUTH CHECK
  ========================== */
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 🚫 Not logged in
  if (!user) {
    if (
      path.startsWith('/dashboard') ||
      path.startsWith('/mentor') ||
      path.startsWith('/doctor') ||
      path.startsWith('/admin')
    ) {
      return NextResponse.redirect(new URL('/signup', req.url));
    }
    return res;
  }

  /* ==========================
     2️⃣ FETCH USER ROLE
  ========================== */
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile?.role) {
    return NextResponse.redirect(new URL('/signup', req.url));
  }

  const role = profile.role;

  /* ==========================
     3️⃣ DASHBOARD REDIRECT HUB
  ========================== */
  if (path === '/dashboard-redirect') {
    return NextResponse.redirect(
      new URL(getDashboardPath(role), req.url)
    );
  }

  /* ==========================
     4️⃣ BLOCK AUTH PAGES
  ========================== */
  if (path === '/signup' || path === '/verify-otp') {
    return NextResponse.redirect(
      new URL(getDashboardPath(role), req.url)
    );
  }

  /* ==========================
     5️⃣ ROLE PROTECTION
  ========================== */
  if (path.startsWith('/admin') && role !== 'admin') {
    return NextResponse.redirect(new URL('/unauthorized', req.url));
  }

  if (path.startsWith('/mentor') && role !== 'mentor') {
    return NextResponse.redirect(new URL('/unauthorized', req.url));
  }

  if (path.startsWith('/doctor') && role !== 'doctor') {
    return NextResponse.redirect(new URL('/unauthorized', req.url));
  }

  if (path.startsWith('/dashboard') && role !== 'user') {
    return NextResponse.redirect(new URL('/unauthorized', req.url));
  }

  return res;
}

/* ==========================
   🔁 ROLE → DASHBOARD
========================== */
function getDashboardPath(role: string) {
  switch (role) {
    case 'admin':
      return '/admin/dashboard';
    case 'mentor':
      return '/mentor/dashboard';
    case 'doctor':
      return '/doctor/dashboard';
    default:
      return '/mental-wellness/postbooking'; 
  }
}

/* ==========================
   ✅ MATCHER (FIXED)
========================== */
export const config = {
  matcher: [
    '/mental-wellness/:path*', // 🔥 REQUIRED
    '/dashboard/:path*',
    '/mentor/:path*',
    '/doctor/:path*',
    '/admin/:path*',
    '/signup',
    '/verify-otp',
  ],
};
