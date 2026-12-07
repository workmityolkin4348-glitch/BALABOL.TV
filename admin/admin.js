(function () {
  const KEY = "balabol_tv_posts_v1";
  const form = document.getElementById("post-form");
  const status = document.getElementById("status");
  const saved = document.getElementById("saved-posts");

  function readPosts() {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch (_) { return []; }
  }
  function writePosts(posts) { localStorage.setItem(KEY, JSON.stringify(posts)); }

  function render() {
    const posts = readPosts();
    saved.innerHTML = "";
    if (!posts.length) {
      const empty = document.createElement("p");
      empty.className = "hint";
      empty.textContent = "Пока публикаций нет.";
      saved.append(empty);
      return;
    }
    posts.forEach((post, index) => {
      const row = document.createElement("article");
      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = post.title;
      const detail = document.createElement("div");
      detail.className = "hint";
      detail.textContent = post.category + " · " + post.date;
      info.append(title, detail);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "delete-button";
      remove.textContent = "Удалить";
      remove.addEventListener("click", () => {
        const updated = readPosts();
        updated.splice(index, 1);
        writePosts(updated);
        render();
        status.textContent = "Публикация удалена из локальной демо-ленты.";
      });
      row.append(info, remove);
      saved.append(row);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const title = String(data.get("title") || "").trim();
    const body = String(data.get("body") || "").trim();
    if (!title || !body) return;
    const posts = readPosts();
    posts.push({
      title,
      category: String(data.get("category") || "НОВОСТИ"),
      body,
      date: new Date().toLocaleDateString("ru-RU")
    });
    writePosts(posts);
    form.reset();
    status.textContent = "Готово! Новость сохранена в этом браузере. Открой главную страницу в том же браузере.";
    render();
  });

  render();
})();
