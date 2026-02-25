import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);
 
/**
 * Matches anything that is not following the specified block (negative lookahead (?!...) ):
 * - api
 * - trpc
 * - _next
 * - _vercel
 * - anything containing dot (.* \. .*)
 */
export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)'
}