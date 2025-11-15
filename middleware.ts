import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isDetailPage = /^\/(sell|buy)\/\d+$/.test(pathname);

  const response = NextResponse.next();
  
  if (isDetailPage) {
    response.headers.set("x-is-detail-page", "true");
  }

  return response;
}

export const config = {
  matcher: ["/sell/:id*", "/buy/:id*"],
};

