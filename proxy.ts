import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only the private dashboard is gated — the portfolio at "/" is public.
  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  const auth = req.cookies.get("hub_auth");
  if (!auth || auth.value !== "1") {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
