const NEWS_KEY = "";

const CATEGORIES = {
  "": "",
  technology: "technology",
  business: "business",
  sports: "sports",
  health: "health",
  science: "science",
  entertainment: "entertainment",
};

const PROXIES = [
  (u) => u,
  (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
];

async function fetchNews(category = "", query = "") {
  if (!NEWS_KEY) {
    throw new Error("NewsData.io API key is not configured.");
  }

  const cat = CATEGORIES[category] || "";
  let params = `apikey=${NEWS_KEY}&country=in&language=en&size=10${cat ? `&category=${cat}` : ""}`;
  if (query) params += `&q=${encodeURIComponent(query)}`;
  const baseUrl = `https://newsdata.io/api/1/latest?${params}`;

  for (const buildUrl of PROXIES) {
    try {
      const res = await fetch(buildUrl(baseUrl));
      if (!res.ok) continue;
      const text = await res.text();
      let data;
      try { data = JSON.parse(text); } catch { continue; }

      // allorigins.win/get wraps in { contents: "..." }
      if (data.contents) {
        try { data = JSON.parse(data.contents); } catch { continue; }
      }

      if (data?.status === "success" && Array.isArray(data.results)) {
        const items = data.results.filter(r => r.title);
        if (items.length) {
          return items.map(r => ({
            title: r.title,
            description: (r.description || "").replace(/<[^>]*>/g, "").substring(0, 200),
            content: (r.content || r.description || "").replace(/<[^>]*>/g, "").substring(0, 500),
            image_url: r.image_url || r.urlToImage || "",
            pubDate: r.pubDate,
            source_id: r.source_id || r.source?.name || "News",
            link: r.link || r.url || "#",
          }));
        }
      }
    } catch {}
  }

  throw new Error("Could not fetch news");
}
