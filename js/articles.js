(() => {
  const articles = window.ARTICLES || [];
  const ARROW = '<svg class="icon" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>';

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const url = (slug) => `article.html?${encodeURIComponent(slug)}`;
  const fmt = (d) => new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  /* ---------- Home: article cards ---------- */
  const grid = document.querySelector("[data-articles-grid]");
  if (grid) {
    articles.forEach((a) => {
      const card = el("article", "article-card");
      card.append(el("h3", "article-card__title", a.title), el("p", "article-card__desc", a.excerpt));

      const actions = el("div", "article-card__actions");
      const link = el("a", "read-more", "Read more");
      link.href = url(a.slug);
      const arrow = el("span", "round-btn round-btn--sm");
      arrow.setAttribute("aria-hidden", "true");
      arrow.innerHTML = ARROW;
      actions.append(link, arrow);

      card.append(actions);
      grid.append(card);
    });
  }

  /* ---------- Article page ---------- */
  const root = document.querySelector("[data-article]");
  if (!root) return;

  const slug = decodeURIComponent(location.search.slice(1));
  const index = articles.findIndex((a) => a.slug === slug);
  const a = articles[index];

  if (!a) {
    document.title = "Article not found — Puja Rai";
    root.append(
      el("h1", "article__title", "Article not found"),
      el("p", "article__lead", "This article does not exist or was moved.")
    );
    const back = el("a", "read-more", "All articles");
    back.href = "index.html#articles";
    root.append(back);
    return;
  }

  document.title = `${a.title} — Puja Rai`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", a.excerpt);

  const back = el("a", "article__back", "← All articles");
  back.href = "index.html#articles";

  const tags = el("ul", "article__tags");
  a.tags.forEach((t) => tags.append(el("li", null, t)));

  const info = el("p", "article__meta", `${fmt(a.date)} · ${a.readTime}`);

  root.append(back, tags, el("h1", "article__title", a.title), info);

  if (a.cover) {
    const img = el("img", "article__cover");
    img.src = a.cover;
    img.alt = "";
    img.onerror = () => img.remove();
    root.append(img);
  }

  const body = el("div", "article__body");
  a.content.forEach((b) => {
    if (b.type === "h2") body.append(el("h2", null, b.text));
    else if (b.type === "p") body.append(el("p", null, b.text));
    else if (b.type === "list") {
      const ul = el("ul");
      b.items.forEach((i) => ul.append(el("li", null, i)));
      body.append(ul);
    } else if (b.type === "code") {
      const pre = el("pre");
      const code = el("code", b.lang ? `lang-${b.lang}` : "", b.text);
      pre.append(code);
      body.append(pre);
    }
  });
  root.append(body);

  /* prev / next */
  const nav = el("nav", "article__pager");
  nav.setAttribute("aria-label", "More articles");
  const prev = articles[index - 1];
  const next = articles[index + 1];
  [[prev, "Previous"], [next, "Next"]].forEach(([item, label]) => {
    if (!item) { nav.append(el("span")); return; }
    const l = el("a", "article__pager-link");
    l.href = url(item.slug);
    l.append(el("small", null, label), el("span", null, item.title));
    nav.append(l);
  });
  root.append(nav);
})();