/** Browser Fetch Metadata survives proxy host rewrites and cannot be set by page scripts. */
export function sameOrigin(request: Request) {
  const value = request.headers.get("origin");
  if (!value) return false;
  let origin: URL;
  try {
    origin = new URL(value);
  } catch {
    return false;
  }
  if (!["http:", "https:"].includes(origin.protocol) || origin.origin !== value) return false;

  const site = request.headers.get("sec-fetch-site");
  // same-site is not same-origin: sibling domains must never mutate Sol sessions.
  if (site) return site === "same-origin";

  // Older browsers/non-browser clients without Fetch Metadata use exact host checks.
  const host =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    new URL(request.url).host;
  const protocol =
    request.headers.get("x-forwarded-proto") ?? new URL(request.url).protocol.slice(0, -1);
  return origin.host === host && origin.protocol === `${protocol}:`;
}
