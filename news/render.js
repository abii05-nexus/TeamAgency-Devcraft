const FALLBACK_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='300' viewBox='0 0 500 300'%3E%3Crect fill='%231e293b' width='500' height='300'/%3E%3Ctext x='250' y='155' text-anchor='middle' fill='%2364748b' font-size='64'%3E📰%3C/text%3E%3C/svg%3E";

function displayNews(articles) {
  const container = document.getElementById("newsContainer");
  container.innerHTML = "";
  if (!articles || articles.length === 0) {
    container.innerHTML = "<h2 style='text-align:center;padding:40px;color:#666;'>No articles found.</h2>";
    return;
  }

  articles.forEach((article, idx) => {
    const imageUrl = article.image_url || FALLBACK_IMG;
    const title = article.title || "Untitled";
    const desc = (article.description || "").replace(/<[^>]*>/g, "").substring(0, 80) + "...";
    const fullDesc = (article.content || article.description || "No content available.").replace(/<[^>]*>/g, "");
    const pubDate = article.pubDate ? new Date(article.pubDate).toLocaleDateString() : "";
    const source = article.source_id || "News";
    const link = article.link || "#";

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${imageUrl}" alt="${title}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';this.style.objectFit='none'">
      </div>
      <div class="content">
        <h3>${title}</h3>
        <p>${desc}</p>
      </div>
    `;
    card.onclick = () => {
      document.getElementById("modal").style.display = "flex";
      const modalImg = document.getElementById("modalImage");
      modalImg.src = imageUrl;
      modalImg.onerror = function() { this.src = FALLBACK_IMG; this.style.objectFit = "none"; };
      document.getElementById("modalTitle").innerText = title;
      document.getElementById("modalDesc").innerText = fullDesc;
      document.getElementById("modalDate").innerText = pubDate ? "📅 " + pubDate : "";
      document.getElementById("modalLocation").innerText = "📍 " + source;
      document.getElementById("modalLink").innerHTML = link !== "#" ? `<a href="${link}" target="_blank" rel="noopener" style="display:inline-block;margin-top:12px;padding:10px 20px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;font-weight:600;">Read full article →</a>` : "";
    };
    container.appendChild(card);
  });
}
