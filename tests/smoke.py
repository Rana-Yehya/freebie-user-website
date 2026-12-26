"""Smoke check a running Next app without DATABASE_URL (safe failure mode)."""
import urllib.request, urllib.error, os
base = os.getenv("TEST_BASE_URL", "http://127.0.0.1:3000")
checks = [
 ("/", 200, "Make every moment"), ("/product/search", 200, "temporarily unavailable"),
 ("/product/MISSING", 200, "temporarily unavailable"), ("/cart", 200, "Loading your cart"),
 ("/about-us", 200, "We are Freebie"), ("/privacy-policy", 200, "Shopping without an account"),
 ("/terms-of-service", 200, "Placing an order"), ("/faq", 200, "How do I order"),
 ("/occasions/ramadan", 200, "temporarily unavailable"), ("/bad-route", 404, "find this page"),
 ("/api/catalog", 503, "unavailable"), ("/robots.txt", 200, "Disallow: /"),
 ("/assets/freebie-gifting-hero.webp", 200, None),
]
for path, expected, text in checks:
    try:
        result = urllib.request.urlopen(base + path, timeout=15)
    except urllib.error.HTTPError as exc:
        result = exc
    body = result.read()
    assert result.status == expected and (text is None or text.encode() in body), path
    print("PASS", path, expected)
