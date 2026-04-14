export default async function handler(req, res) {
  // ✅ CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  try {
    const { id } = req.query;
    if (!id) {
      return res.status(400).json({ error: "Missing book id" });
    }

    // 🔐 ONLY TOKEN (NO Bearer here)
    const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NWI0MmJjNzQwZGFkMjQzN2I1NzhlYiIsInJvbGUiOiJzdHVkZW50IiwiaXAiOiIxNTIuNTkuMTkuMTY4IiwiZGV2aWNlIjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzE0Ni4wLjAuMCBTYWZhcmkvNTM3LjM2IiwiaWF0IjoxNzc2MTA5MzQ5LCJleHAiOjE4MzkxODEzNDl9.ttQtFRFnLrRJnDHrnlvO6Cq2nEd60kuihX39R45U9tg";

    const url = `https://auth.ssccglpinnacle.com/api/chapters-ebook/${encodeURIComponent(id)}`;

    const r = await fetch(url, {
      method: "GET",
      headers: {
        "accept": "application/json, text/plain, */*",
        "accept-language": "en-US,en;q=0.9",
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",

        // 🔥 CORRECT AUTH
        "authorization": `Bearer ${TOKEN}`,

        "referer": "https://ebooks.ssccglpinnacle.com/",
        "origin": "https://ebooks.ssccglpinnacle.com",

        // 🚫 cache avoid
        "cache-control": "no-cache",
        "pragma": "no-cache"
      }
    });

    const text = await r.text();

    // 🔍 debug
    res.setHeader("X-Upstream-Status", String(r.status));

    // ✅ JSON response
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    return res.status(r.status).send(text);

  } catch (e) {
    return res.status(500).json({
      error: "Proxy error",
      message: String(e?.message || e)
    });
  }
}
