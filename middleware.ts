import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { NextResponse } from "next/server";

function transferSetCookies(source: NextResponse, target: NextResponse): void {
  const setCookie = source.headers.getSetCookie();
  setCookie.forEach((value) => {
    target.headers.append("set-cookie", value);
  });
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const { response, user } = await updateSession(request);

  const isAdminRoute = pathname.startsWith("/admin");
  const isAdminLoginRoute = pathname === "/admin/login";

  if (isAdminRoute && !isAdminLoginRoute && !user) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    const redirect = NextResponse.redirect(loginUrl, { status: 307 });
    transferSetCookies(response, redirect);
    return redirect;
  }

  if (isAdminLoginRoute && user) {
    const redirect = NextResponse.redirect(new URL("/admin", request.url), {
      status: 307,
    });
    transferSetCookies(response, redirect);
    return redirect;
  }

  return response;
}

export const config = {
  matcher: [
    "/admin/:path*",
  ],
};
