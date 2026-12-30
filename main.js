// Language switch. Add ?lang=de or ?lang=en to the address to link straight to one language.
function setLang(l) {
  document.documentElement.lang = l;
  document.querySelectorAll("[data-set]").forEach(b => b.setAttribute("aria-pressed", b.dataset.set === l));
  document.querySelectorAll(":is(img, video)[data-en]").forEach(i => { i.tagName === "IMG" ? i.alt = i.dataset[l] : i.setAttribute("aria-label", i.dataset[l]); });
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
fill("bachelorsubjects", bachelorSubjects, t => el("li", ...both(t)));
fill("skillgroups", skills, g => el("article", el("h3", ...both(g.group)), Object.assign(el("ul", ...g.items.map(t => el("li", ...both(t)))), { className: "tags" })));
fill("softskills", softSkills, t => el("li", ...both(t)));
// A video plays only while the cursor is on it; on a touch screen, a tap starts and stops it
function hoverClip(video, start) {
  const clip = Object.assign(el("div", video), { className: "clip" });
  const rewind = () => { video.currentTime = start; };
  const play = () => { video.play().catch(() => {}); };
  const stop = () => { video.pause(); rewind(); };
  video.addEventListener("loadedmetadata", rewind, { once: true });
  video.addEventListener("play", () => clip.classList.add("on"));
  video.addEventListener("pause", () => clip.classList.remove("on"));
  clip.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") play(); });
  clip.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") stop(); });
  clip.addEventListener("click", e => { if (e.pointerType !== "mouse") video.paused ? play() : stop(); });
  video.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); video.paused ? play() : stop(); } });
  return clip;
}
fill("projects", projects, p => {
  const info = el("div", el("h3", ...both(p.name)), Object.assign(el("p", ...both(p.meta)), { className: "meta" }), el("p", ...both(p.text)));
  if (p.tools) info.append(Object.assign(el("p", ...(p.tools.en ? both(p.tools) : [p.tools])), { className: "meta" }));
  // The German page of a project folder is README.de.md
  const german = p.link.replace("/tree/", "/blob/") + "/README.de.md";
  info.append(...[["en", "View on GitHub", p.link], ["de", "Auf GitHub ansehen", german]].map(([lang, text, href]) =>
    Object.assign(el("a", text), { className: "button", href, lang })));
  const row = el("article", info);
  if (p.image) {
    const pic = p.video
      ? Object.assign(el("video"), { src: p.video, poster: p.image, muted: true, loop: true, playsInline: true, preload: "auto", tabIndex: 0 })
      : Object.assign(el("img"), { src: p.image, loading: "lazy" });
    pic.dataset.en = p.alt.en; pic.dataset.de = p.alt.de;
    row.prepend(p.video ? hoverClip(pic, p.start || 0) : pic);
  }
  return row;
});
setLang(document.documentElement.lang);

// Print with all details open
addEventListener("beforeprint", () => document.querySelectorAll("details").forEach(d => { d.open = true; }));
