const loader = document.getElementById("loader");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categorySelect = document.getElementById("categorySelect");

async function getNews(category = "", query = "") {
  loader.style.display = "block";
  document.getElementById("newsContainer").innerHTML = "";
  try {
    allArticles = await fetchNews(category, query);
    displayNews(allArticles);
  } catch (error) {
    document.getElementById("newsContainer").innerHTML =
      `<h2 style="text-align:center;color:#dc2626;padding:40px;">⚠️ ${error.message}</h2>`;
  } finally {
    loader.style.display = "none";
  }
}

function handleSearch() {
  const query = searchInput.value.trim();
  const category = categorySelect.value;
  getNews(category, query);
}

searchBtn.addEventListener("click", handleSearch);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});

categorySelect.addEventListener("change", () => {
  const query = searchInput.value.trim();
  getNews(categorySelect.value, query);
});

document.getElementById("closeBtn").onclick = () => { document.getElementById("modal").style.display = "none"; };
window.onclick = (e) => { if (e.target === document.getElementById("modal")) document.getElementById("modal").style.display = "none"; };

getNews();
