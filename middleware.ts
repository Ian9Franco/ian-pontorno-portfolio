import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import type { NextFetchEvent } from "next/server"
import {
  postBotPageView,
  shouldReportBotPageView,
} from "@/lib/intelligence-bot-middleware"
import {
  OWNER_DEVICE_COOKIE,
  constantTimeEqual,
  ownerCookieMaxAge,
  sanitizeOwnerDeviceLabel,
} from "@/lib/owner-device"

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const meParam = request.nextUrl.searchParams.get("me")
  const ownerSecret = process.env.OWNER_DEVICE_SECRET?.trim()

  if (meParam && ownerSecret && constantTimeEqual(meParam.trim(), ownerSecret)) {
    const rawDevice = request.nextUrl.searchParams.get("device")?.trim().toLowerCase()
    const cleanUrl = request.nextUrl.clone()
    cleanUrl.searchParams.delete("me")
    cleanUrl.searchParams.delete("device")

    const response = NextResponse.redirect(cleanUrl)
    if (rawDevice === "off" || rawDevice === "clear") {
      response.cookies.set(OWNER_DEVICE_COOKIE, "", {
        path: "/",
        maxAge: 0,
        sameSite: "lax",
        secure: request.nextUrl.protocol === "https:",
      })
    } else {
      const label = sanitizeOwnerDeviceLabel(request.nextUrl.searchParams.get("device"))
      response.cookies.set(OWNER_DEVICE_COOKIE, label, {
        path: "/",
        maxAge: ownerCookieMaxAge(),
        sameSite: "lax",
        secure: request.nextUrl.protocol === "https:",
        httpOnly: false,
      })
    }
    return response
  }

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