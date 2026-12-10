import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, isValidSessionToken } from "@/lib/admin/session";

// Sends anyone who isn't signed in from /admin pages to the admin sign-in page.
// Every admin page and action also checks on its own (src/lib/admin/auth.ts).
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();

  // Server action calls are checked inside each action (requireAdmin), which
  // can send the browser to the sign-in page properly. A redirect here would
  // break the page instead, for example when a sign-in runs out mid-edit.
  if (request.method === "POST" && request.headers.has("next-action")) {
    return NextResponse.next();
  }

  if (await isValidSessionToken(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.next();
  }

  const login = new URL("/admin/login", request.url);
  login.searchParams.set("next", pathname + search);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
