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
fill("softskills", softSkills, t => el("li", ...both(t)));
fill("projects", projects, p => {
  const card = el("article", el("h3", ...both(p.name)), Object.assign(el("p", ...both(p.text)), { className: "sum" }));
  if (p.when) card.prepend(Object.assign(el("p", ...both(p.when)), { className: "when date" }));
  // Everything except the summary stays closed until the visitor opens "Details"
  const more = el("details", el("summary", "Details"));
  if (p.points) more.append(Object.assign(el("ul", ...p.points.map(t => el("li", ...both(t)))), { className: "points" }));
  if (p.tools) more.append(Object.assign(el("p", ...(p.tools.en ? both(p.tools) : [p.tools])), { className: "soft" }));
  if (p.link) {
    // The German page of a project folder is README.de.md
    const german = p.link.replace("/tree/", "/blob/") + "/README.de.md";
    more.append(el("p", ...[["en", "Link to GitHub repository", p.link], ["de", "Link zum GitHub-Repository", german]].map(([lang, text, href]) =>
      Object.assign(el("a", text), { className: "repo", href, lang }))));
  }
  card.append(more);
  return card;
});

// Print with all details open
addEventListener("beforeprint", () => document.querySelectorAll("details").forEach(d => { d.open = true; }));
