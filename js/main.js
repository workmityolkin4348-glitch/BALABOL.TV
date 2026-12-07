// Balabol.tv: вывод публикаций, созданных в локальной демо-админке.
(function () {
  const STORAGE_KEY = "balabol_tv_posts_v1";
  const list = document.getElementById("news-list");
  if (!list) return;

  let posts = [];
  try { posts = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch (_) { posts = []; }

  if (!posts.length) return;
  list.innerHTML = "";
  posts.slice().reverse().forEach((post) => {
    const article = document.createElement("article");
    article.className = "news-card";
    const art = document.createElement("div");
    art.className = "news-art";
    art.textContent = post.category || "НОВОСТИ";
    const copy = document.createElement("div");
    copy.className = "news-copy";
    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = post.date || "ПУБЛИКАЦИЯ";
    const title = document.createElement("h3");
    title.textContent = post.title;
    const body = document.createElement("p");
    body.textContent = post.body;
    copy.append(meta, title, body);
    article.append(art, copy);
    list.append(article);
  });
})();
