const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 8085;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function fetchJson(url, timeoutMs = 4500) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      { headers: { "User-Agent": "ANWAR_AI_MARKETING/2.0 (Local Consultancy Assistant)" } },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return fetchJson(res.headers.location, timeoutMs).then(resolve).catch(reject);
        }
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(body));
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.setTimeout(timeoutMs, () => {
      req.destroy();
      reject(new Error("Request timeout"));
    });
    req.on("error", reject);
  });
}

function stripHtml(str) {
  return (str || "").replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim();
}

async function searchInternet(query) {
  const cleanQ = (query || "").trim().slice(0, 180);
  if (!cleanQ) return [];

  const ddgUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(cleanQ)}&format=json&no_html=1&skip_disambig=1`;
  const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanQ)}&format=json&utf8=1&srlimit=3`;

  const [ddgRes, wikiRes] = await Promise.allSettled([fetchJson(ddgUrl), fetchJson(wikiUrl)]);
  const results = [];

  if (ddgRes.status === "fulfilled" && ddgRes.value) {
    const d = ddgRes.value;
    if (d.AbstractText) {
      results.push({
        title: d.Heading || cleanQ,
        snippet: d.AbstractText,
        url: d.AbstractURL || `https://duckduckgo.com/?q=${encodeURIComponent(cleanQ)}`,
        source: "DuckDuckGo Web"
      });
    }
    if (Array.isArray(d.RelatedTopics)) {
      for (const topic of d.RelatedTopics.slice(0, 3)) {
        if (topic && topic.Text && topic.FirstURL) {
          results.push({
            title: topic.Text.split(" - ")[0].slice(0, 80),
            snippet: topic.Text,
            url: topic.FirstURL,
            source: "DuckDuckGo Web"
          });
        }
      }
    }
  }

  if (wikiRes.status === "fulfilled" && wikiRes.value?.query?.search) {
    for (const item of wikiRes.value.query.search.slice(0, 3)) {
      const slug = encodeURIComponent(item.title.replace(/ /g, "_"));
      results.push({
        title: item.title,
        snippet: stripHtml(item.snippet) + "...",
        url: `https://en.wikipedia.org/wiki/${slug}`,
        source: "Wikipedia"
      });
    }
  }

  // Deduplicate by title and cap at 4 crisp results
  const seen = new Set();
  return results.filter((r) => {
    const key = r.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 4);
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
  const cleanPath = parsedUrl.pathname;

  // Admin Panel Password Verification API
  if (cleanPath === "/api/admin-login" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const parsed = JSON.parse(body || "{}");
        const ok = parsed.password === "Z@rajshahi4512";
        res.writeHead(ok ? 200 : 401, { "Content-Type": "application/json; charset=utf-8" });
        return res.end(JSON.stringify({ ok }));
      } catch (_) {
        res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        return res.end(JSON.stringify({ ok: false }));
      }
    });
    return;
  }

  // Auto-Rotation Free No-Key AI Writing API (Rotates across free Pollinations models with zero API key!)
  if (cleanPath === "/api/ai-write" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", async () => {
      try {
        const parsed = JSON.parse(body || "{}");
        const prompt = String(parsed.prompt || "").slice(0, 2400);
        const system = String(parsed.system || "You are ANWAR_AI_MARKETING, a helpful bilingual (Bangla & English) expert writer.").slice(0, 800);
        const models = ["openai", "mistral", "llama", "deepseek"];
        // Round-robin starting index so every request auto-rotates across free engines
        global.__anwarRotIdx = ((global.__anwarRotIdx || 0) + 1) % models.length;

        for (let attempt = 0; attempt < models.length; attempt++) {
          const model = models[(global.__anwarRotIdx + attempt) % models.length];
          try {
            const text = await new Promise((resolve, reject) => {
              const payload = JSON.stringify({
                model,
                messages: [
                  { role: "system", content: system },
                  { role: "user", content: prompt }
                ]
              });
              const r = https.request(
                "https://text.pollinations.ai/",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    "Content-Length": Buffer.byteLength(payload),
                    "User-Agent": "ANWAR_AI_MARKETING/3.0"
                  }
                },
                (resp) => {
                  let out = "";
                  resp.on("data", (c) => (out += c));
                  resp.on("end", () => {
                    if (resp.statusCode >= 200 && resp.statusCode < 300 && out.trim().length > 20) {
                      resolve(out.trim());
                    } else {
                      reject(new Error(`HTTP ${resp.statusCode}`));
                    }
                  });
                }
              );
              r.setTimeout(9000, () => {
                r.destroy();
                reject(new Error("timeout"));
              });
              r.on("error", reject);
              r.write(payload);
              r.end();
            });

            res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
            return res.end(JSON.stringify({ ok: true, engine: `Free Auto-Rotate (${model})`, text }));
          } catch (_) {
            // Try next free model in rotation
          }
        }

        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        return res.end(JSON.stringify({ ok: false, engine: "Local Pro Engine Fallback", text: "" }));
      } catch (err) {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        return res.end(JSON.stringify({ ok: false, error: err.message, text: "" }));
      }
    });
    return;
  }

  // Live Internet Search API for Direct Consultancy Chat
  if (cleanPath === "/api/search") {
    const q = parsedUrl.searchParams.get("q") || "";
    try {
      const results = await searchInternet(q);
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify({ ok: true, query: q, results }));
    } catch (err) {
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify({ ok: false, query: q, results: [], error: err.message }));
    }
  }

  let filePath = path.join(ROOT, cleanPath === "/" ? "index.html" : cleanPath);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not Found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`ANWAR_AI_MARKETING running at http://localhost:${PORT} (with /api/search enabled)`);
});
