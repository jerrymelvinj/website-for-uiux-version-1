/*
 * Open UX School: site behaviour (no dependencies, no build step).
 *
 *  1. Shared header + footer
 *  2. ⓘ cards for any element with  data-term="glossary-id"
 *  3. Lesson chrome: path sidebar, prev/next, "mark complete", progress
 *  4. Quick-check quizzes
 *  5. Home page lesson cards + progress bar
 *  6. Glossary page: search + category filters
 *
 * Language is taken from <html lang="..">; falls back to English.
 */
(function () {
  "use strict";

  const UX = window.UX || {};
  const lang = (document.documentElement.lang || "en").slice(0, 2);
  const T = (UX.i18n && (UX.i18n[lang] || UX.i18n.en)) || {};
  const G = (UX.glossary && (UX.glossary[lang] || UX.glossary.en)) || {};
  const body = document.body;
  const root = body.dataset.root || "";
  const page = body.dataset.page || "";
  const LESSONS = T.lessons || [];
  const STORE_KEY = "openux-progress-v1";
  // One pastel block per lesson card (Studio Multi-Pop block colours)
  const TILES = ["--lilac", "--cream", "--mint", "--lime", "--pink", "--coral", "--lilac", "--lime"];

  /* ---------- helpers ---------- */
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const fmt = (str, vars) => String(str).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : ""));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lessonHref = (id) => `${root}lessons/${id}.html`;

  function getDone() {
    try { return new Set(JSON.parse(localStorage.getItem(STORE_KEY)) || []); }
    catch (e) { return new Set(); }
  }
  function setDone(set) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify([...set])); } catch (e) { /* private mode */ }
  }

  /* =========================================================
     1. Header + footer
     ========================================================= */
  function renderChrome() {
    const nav = T.nav || {};
    const links = [
      ["home", `${root}index.html`, nav.home],
      ["learn", `${root}index.html#path`, nav.learn],
      ["glossary", `${root}glossary.html`, nav.glossary],
      ["today", `${root}ux-today.html`, nav.today]
    ];
    const current = page === "lesson" ? "learn" : page;

    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="container">
        <a class="brand" href="${root}index.html">
          <span class="brand-mark" aria-hidden="true">i</span>${esc(T.siteName)}
        </a>
        <nav class="nav" aria-label="Main">
          ${links.map(([key, href, label]) =>
            `<a href="${href}"${key === current ? ' aria-current="page"' : ""}>${esc(label)}</a>`).join("")}
        </nav>
      </div>`;

    const skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.textContent = T.skip;

    body.prepend(header);
    body.prepend(skip);

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <span><strong>${esc(T.siteName)}</strong> · ${esc(T.footer.mission)}</span>
        <span>${esc(T.footer.hint)}</span>
      </div>`;
    body.append(footer);
  }

  /* =========================================================
     2. ⓘ cards
     ========================================================= */
  let card, cardBtn = null, pinned = false, hoverTimer = null;

  function buildCard() {
    card = document.createElement("div");
    card.className = "icard";
    card.id = "icard";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-labelledby", "icard-term");
    card.hidden = true;
    body.append(card);

    card.addEventListener("mouseenter", () => clearTimeout(hoverTimer));
    card.addEventListener("mouseleave", () => { if (!pinned) scheduleClose(); });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeCard(true); }
      if (e.key === "Tab") { // keep focus inside while open, small dialog
        const f = $$("button, a", card);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  function openCard(btn, { focus = false, pin = false } = {}) {
    const id = btn.dataset.for;
    const entry = G[id];
    if (!entry) return;
    if (cardBtn && cardBtn !== btn) cardBtn.setAttribute("aria-expanded", "false");
    cardBtn = btn;
    pinned = pin;

    card.innerHTML = `
      <div class="icard-head">
        <div>
          <span class="icard-cat">${esc(entry.cat || "")}</span>
          <p class="icard-term" id="icard-term">${esc(entry.term)}</p>
        </div>
        <button class="icard-close" type="button" aria-label="${esc(T.icard.close)}">✕</button>
      </div>
      <p>${esc(entry.meaning)}</p>
      ${entry.analogy ? `<p class="icard-analogy"><strong>${esc(T.icard.analogy)}</strong>${esc(entry.analogy)}</p>` : ""}
      <a class="icard-more" href="${root}glossary.html#${encodeURIComponent(id)}">${esc(T.icard.more)}</a>`;
    $(".icard-close", card).addEventListener("click", () => closeCard(true));

    card.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    positionCard(btn);
    if (focus) $(".icard-close", card).focus();
  }

  function positionCard(btn) {
    const r = btn.getBoundingClientRect();
    const cw = card.offsetWidth, ch = card.offsetHeight;
    const gap = 10, pad = 12;
    let left = r.left + r.width / 2 - cw / 2;
    left = Math.max(pad, Math.min(left, document.documentElement.clientWidth - cw - pad));
    let top = r.bottom + gap;
    if (top + ch > window.innerHeight - pad && r.top - ch - gap > pad) top = r.top - ch - gap;
    card.style.left = `${left + window.scrollX}px`;
    card.style.top = `${top + window.scrollY}px`;
  }

  function closeCard(returnFocus) {
    if (!card || card.hidden) return;
    card.hidden = true;
    pinned = false;
    if (cardBtn) {
      cardBtn.setAttribute("aria-expanded", "false");
      if (returnFocus) cardBtn.focus();
    }
    cardBtn = null;
  }

  function scheduleClose() {
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => { if (!pinned) closeCard(false); }, 250);
  }

  function initTerms() {
    const terms = $$("[data-term]");
    if (!terms.length) return;
    buildCard();
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    terms.forEach((el) => {
      const id = el.dataset.term;
      const entry = G[id];
      if (!entry) { console.warn(`[OpenUX] Missing glossary entry: "${id}"`); return; }
      el.classList.add("term");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "term-btn";
      btn.textContent = "i";
      btn.dataset.for = id;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", "icard");
      btn.setAttribute("aria-label", fmt(T.icard.btnLabel, { term: entry.term }));
      el.append(btn);

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (cardBtn === btn && !card.hidden && pinned) { closeCard(false); return; }
        // detail === 0 means keyboard activation → move focus into the card
        openCard(btn, { focus: e.detail === 0, pin: true });
      });

      if (canHover) {
        btn.addEventListener("mouseenter", () => {
          clearTimeout(hoverTimer);
          if (pinned) return;
          hoverTimer = setTimeout(() => openCard(btn), 120);
        });
        btn.addEventListener("mouseleave", () => { if (!pinned) scheduleClose(); });
      }
    });

    document.addEventListener("click", (e) => {
      if (card && !card.hidden && !card.contains(e.target)) closeCard(false);
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCard(true); });
    window.addEventListener("resize", () => { if (cardBtn && !card.hidden) positionCard(cardBtn); });
  }

  /* =========================================================
     3. Lesson chrome
     ========================================================= */
  function initLesson() {
    const id = body.dataset.lesson;
    const idx = LESSONS.findIndex((l) => l.id === id);
    if (idx < 0) return;
    const L = T.lesson;
    const lesson = LESSONS[idx];
    const done = getDone();

    const meta = $("[data-lesson-meta]");
    if (meta) {
      meta.textContent = `${fmt(L.of, { n: idx + 1, total: LESSONS.length })} · ${fmt(L.minutes, { m: lesson.minutes })}`;
    }

    const aside = $("#lesson-aside");
    if (aside) {
      aside.innerHTML = `
        <nav class="aside-box" aria-label="${esc(L.pathTitle)}">
          <h2>${esc(L.pathTitle)}</h2>
          <ol>
            ${LESSONS.map((l, i) => `
              <li class="${done.has(l.id) ? "is-done" : ""}">
                <a href="${lessonHref(l.id)}"${i === idx ? ' aria-current="page"' : ""}>${esc(l.title)}</a>
                ${done.has(l.id) ? '<span class="visually-hidden">(done)</span>' : ""}
              </li>`).join("")}
          </ol>
        </nav>`;
    }

    const navEl = $("#lesson-nav");
    if (navEl) {
      const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
      navEl.innerHTML = `
        <div>${prev ? `<a href="${lessonHref(prev.id)}" rel="prev"><small>← ${esc(L.prev)}</small>${esc(prev.title)}</a>` : ""}</div>
        <div style="text-align:right">${next
          ? `<a href="${lessonHref(next.id)}" rel="next"><small>${esc(L.next)} →</small>${esc(next.title)}</a>`
          : `<a href="${root}index.html#path"><small>${esc(L.finished)}</small>${esc(L.backHome)}</a>`}</div>`;
    }

    const row = $("#complete-row");
    if (row) {
      const draw = () => {
        const d = getDone();
        row.innerHTML = d.has(id)
          ? `<strong style="color:var(--good)" role="status">${esc(L.done)}</strong>
             <button class="btn btn-ghost" type="button" data-act="undo">${esc(L.undo)}</button>`
          : `<button class="btn btn-good" type="button" data-act="done">${esc(L.markDone)}</button>`;
      };
      row.addEventListener("click", (e) => {
        const act = e.target.closest("[data-act]");
        if (!act) return;
        const d = getDone();
        act.dataset.act === "done" ? d.add(id) : d.delete(id);
        setDone(d);
        draw();
        const li = aside && $$("li", aside)[idx];
        if (li) li.classList.toggle("is-done", d.has(id));
        $("button", row)?.focus();
      });
      draw();
    }
  }

  /* =========================================================
     4. Quizzes
     ========================================================= */
  function initQuizzes() {
    $$("form.quiz").forEach((form) => {
      const answer = form.dataset.answer;
      const fb = $(".quiz-feedback", form);
      const explain = $(".quiz-explain", form);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const picked = $("input:checked", form);
        $$("label", form).forEach((l) => l.classList.remove("correct", "wrong"));
        if (!picked) { fb.textContent = T.quiz.pick; return; }
        const ok = picked.value === answer;
        picked.closest("label").classList.add(ok ? "correct" : "wrong");
        if (!ok) $(`input[value="${answer}"]`, form)?.closest("label").classList.add("correct");
        fb.textContent = ok ? T.quiz.correct : T.quiz.wrong;
        if (explain) explain.hidden = false;
      });
    });
  }

  /* =========================================================
     5. Home page
     ========================================================= */
  function initHome() {
    const list = $("#path-list");
    if (!list) return;
    const done = getDone();
    list.innerHTML = LESSONS.map((l, i) => `
      <li>
        <a class="card${done.has(l.id) ? " is-done" : ""}" href="${lessonHref(l.id)}">
          <span class="card-tile" style="background:var(${TILES[i % TILES.length]})">
            <span class="big" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
            <span class="num">${esc(fmt(T.home.lessonN, { n: i + 1 }))}</span>
          </span>
          <h3>${esc(l.title)}</h3>
          <p>${esc(l.summary)}</p>
          <span class="meta"><span>${fmt(T.lesson.minutes, { m: l.minutes })}</span><span class="done-badge">${esc(T.home.done)}</span></span>
        </a>
      </li>`).join("");

    const bar = $("#progress-bar"), label = $("#progress-text");
    const n = LESSONS.filter((l) => done.has(l.id)).length;
    if (bar) {
      bar.style.width = `${(n / LESSONS.length) * 100}%`;
      bar.parentElement.setAttribute("aria-valuenow", String(n));
      bar.parentElement.setAttribute("aria-valuemax", String(LESSONS.length));
    }
    if (label) label.textContent = fmt(T.progressText, { done: n, total: LESSONS.length });

    const start = $("#start-btn");
    if (start) {
      const nextUp = LESSONS.find((l) => !done.has(l.id)) || LESSONS[0];
      start.href = lessonHref(nextUp.id);
      if (n > 0 && n < LESSONS.length) start.textContent = T.home.continue;
    }
  }

  /* =========================================================
     6. Glossary page
     ========================================================= */
  function initGlossary() {
    const list = $("#gloss-list");
    if (!list) return;
    const GT = T.glossary;
    const search = $("#gloss-search");
    const chipsEl = $("#gloss-chips");
    const countEl = $("#gloss-count");
    const ids = Object.keys(G).sort((a, b) => G[a].term.localeCompare(G[b].term));
    const cats = [...new Set(ids.map((id) => G[id].cat))].sort();
    let activeCat = "";

    search.placeholder = GT.search;
    chipsEl.innerHTML = [["", GT.all], ...cats.map((c) => [c, c])]
      .map(([v, label]) => `<button class="chip" type="button" data-cat="${esc(v)}" aria-pressed="${v === "" ? "true" : "false"}">${esc(label)}</button>`)
      .join("");

    list.innerHTML = ids.map((id) => {
      const e = G[id];
      const rel = (e.related || []).filter((r) => G[r]);
      return `
        <li class="gloss-item" id="${esc(id)}" data-cat="${esc(e.cat)}"
            data-search="${esc((e.term + " " + e.meaning + " " + id).toLowerCase())}">
          <span class="icard-cat">${esc(e.cat)}</span>
          <h2>${esc(e.term)}</h2>
          <p>${esc(e.meaning)}</p>
          ${e.analogy ? `<p class="icard-analogy"><strong>${esc(T.icard.analogy)}</strong>${esc(e.analogy)}</p>` : ""}
          ${rel.length ? `<p class="related">${esc(GT.related)} ${rel.map((r) => `<a href="#${esc(r)}">${esc(G[r].term)}</a>`).join(", ")}</p>` : ""}
        </li>`;
    }).join("");

    const items = $$(".gloss-item", list);
    const empty = $("#gloss-empty");

    function apply() {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      items.forEach((li) => {
        const ok = (!activeCat || li.dataset.cat === activeCat) && (!q || li.dataset.search.includes(q));
        li.hidden = !ok;
        if (ok) shown++;
      });
      empty.hidden = shown > 0;
      empty.textContent = GT.empty;
      countEl.textContent = fmt(GT.count, { n: shown });
    }

    search.addEventListener("input", apply);
    chipsEl.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      activeCat = chip.dataset.cat;
      $$(".chip", chipsEl).forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      apply();
    });
    // Clicking a related link should reveal it even if filtered out
    list.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      search.value = ""; activeCat = "";
      $$(".chip", chipsEl).forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.cat === "")));
      apply();
    });
    apply();

    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) requestAnimationFrame(() => target.scrollIntoView({ block: "center" }));
    }
  }

  /* ---------- boot ---------- */
  renderChrome();
  initTerms();
  initQuizzes();
  if (page === "lesson") initLesson();
  if (page === "home") initHome();
  if (page === "glossary") initGlossary();
})();
