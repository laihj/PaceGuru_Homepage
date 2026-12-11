export const A7S_COLLECT_URL = 'https://a7s.ai/api/collect';

const STATIC_ASSET_RE =
  /\.(?:png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|map|woff2?|ttf|eot|otf|webmanifest|pdf|mp4|webm)$/i;

const BOT_UA_RE =
  /(?:bot|crawler|spider|slurp|scraper|gpt|oai-search|chatgpt|claude|anthropic|perplexity|bytespider|ccbot|cohere-ai|diffbot|deepseek|mistralai|meta-external|facebookexternalhit|google-extended|applebot|headlesschrome|lighthouse|curl\/|wget\/|python-requests|go-http-client|httpx)/i;

/**
 * Determine whether a User-Agent looks like an automated bot or AI crawler.
 */
export function isAutomatedUserAgent(ua) {
  return Boolean(ua && BOT_UA_RE.test(ua));
}

/**
 * Determine whether the incoming HTTP request targets a trackable page/document rather than a static asset.
 */
export function isTrackablePageRequest(pathname, method = 'GET') {
  return (method === 'GET' || method === 'HEAD') && !STATIC_ASSET_RE.test(pathname);
}

/**
 * Extract the client IP address from standard proxy headers with fallback.
 */
export function extractClientIp(headers, fallbackIp = '') {
  const cfIp = headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();

  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) {
    const first = forwardedFor.split(',')[0].trim();
    if (first) return first;
  }

  const realIp = headers.get('x-real-ip');
  if (realIp) return realIp.trim();

  return fallbackIp || '';
}

/**
 * Reconstruct the public request URL using forwarded host/protocol headers when present.
 */
export function buildPublicUrl(request) {
  const headers = request.headers;
  const host = headers.get('x-forwarded-host') || headers.get('host');
  if (host && request.nextUrl) {
    const proto = (headers.get('x-forwarded-proto') || request.nextUrl.protocol || 'https')
      .split(',')[0]
      .replace(':', '')
      .trim() || 'https';
    const search = request.nextUrl.search || '';
    return `${proto}://${host}${request.nextUrl.pathname}${search}`;
  }

  return request.url;
}

/**
 * Build the JSON payload accepted by the A7s server-side collect endpoint.
 */
export function buildA7sCrawlerPayload({ request, status, nowMs = Date.now() }) {
  return {
    events: [
      {
        t: Math.floor(nowMs / 1000),
        u: buildPublicUrl(request),
        ua: request.headers.get('user-agent') || '',
        ip: extractClientIp(request.headers, request.ip || ''),
        r: request.headers.get('referer') || '',
        st: status,
      },
    ],
  };
}

/**
 * Non-blocking server-side A7s reporting for automated/AI crawler requests when A7S_SECRET_KEY is configured.
 */
export function reportA7sCrawler({
  request,
  response,
  event,
  secretKey = process.env.A7S_SECRET_KEY,
  fetchImpl = fetch,
}) {
  if (!secretKey) return null;

  const pathname = request.nextUrl?.pathname || '';
  const method = request.method || 'GET';
  if (!isTrackablePageRequest(pathname, method)) return null;

  const ua = request.headers.get('user-agent') || '';
  if (!isAutomatedUserAgent(ua)) return null;

  const payload = buildA7sCrawlerPayload({
    request,
    status: response.status,
  });

  const promise = Promise.resolve()
    .then(() =>
      fetchImpl(A7S_COLLECT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secretKey}`,
        },
        body: JSON.stringify(payload),
        keepalive: true,
      })
    )
    .catch(() => {});

  if (event && typeof event.waitUntil === 'function') {
    event.waitUntil(promise);
  }

  return promise;
}
