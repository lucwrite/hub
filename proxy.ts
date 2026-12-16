import { NextRequest, NextResponse } from "next/server";
import { isAuthed } from "./lib/gate";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only the private dashboard is gated — the portfolio at "/" is public.
  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  const auth = req.cookies.get("hub_auth");
  if (!(await isAuthed(auth?.value))) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
