// Language switch. Add ?lang=de or ?lang=en to the address to link straight to one language.
function setLang(l) {
  document.documentElement.lang = l;
  document.querySelectorAll("[data-set]").forEach(b => b.setAttribute("aria-pressed", b.dataset.set === l));
}
const wanted = new URLSearchParams(location.search).get("lang");
let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
setLang((wanted || saved) === "de" ? "de" : "en");
document.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", () => {
  setLang(b.dataset.set);
  try { localStorage.setItem("lang", b.dataset.set); } catch {}
}));

// Lists from content.js
const el = (tag, ...kids) => { const e = document.createElement(tag); e.append(...kids); return e; };
const both = t => ["en", "de"].map(l => Object.assign(el("span", t[l]), { lang: l }));
function fill(id, items, make) {
  if (!items.length) return;
  const s = document.getElementById(id);
  s.hidden = false;
  s.lastElementChild.append(...items.map(make));
}
fill("coursework", coursework, t => el("li", ...both(t)));
fill("skillgroups", skills, g => el("article", el("h3", ...both(g.group)), Object.assign(el("ul", ...g.items.map(t => el("li", ...both(t)))), { className: "tags" })));
fill("softskills", softSkills, t => el("article", el("h4", ...both(t.name)), el("p", ...both(t.text))));
fill("projects", projects, p => {
  const card = el("article", el("h3", ...both(p.name)), el("p", ...both(p.text)));
  if (p.when) card.prepend(Object.assign(el("p", ...both(p.when)), { className: "when date" }));
  if (p.points) {
    card.append(Object.assign(el("ul", ...p.points.map(t => el("li", ...both(t)))), { className: "points" }));
  }
  if (p.grade) card.append(Object.assign(el("p", ...both(p.grade)), { className: "grade" }));
  if (p.tools) card.append(Object.assign(el("p", p.tools), { className: "soft" }));
  if (p.link) card.append(el("p", Object.assign(el("a", ...both({ en: "Link to GitHub repository", de: "Link zum GitHub-Repository" })), { className: "repo", href: p.link })));
  if (p.image) card.append(Object.assign(el("img"), { src: p.image, alt: p.alt || "", loading: "lazy" }));
  return card;
});
