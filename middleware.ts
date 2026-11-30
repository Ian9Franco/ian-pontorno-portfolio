import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import type { NextFetchEvent } from "next/server"
import {
  postBotPageView,
  shouldReportBotPageView,
} from "@/lib/intelligence-bot-middleware"

export function middleware(request: NextRequest, event: NextFetchEvent) {
  if (shouldReportBotPageView(request)) {
    event.waitUntil(postBotPageView(request))
  }
  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images/|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|woff2?|ttf|css|js|map|txt)$).*)",
  ],
}