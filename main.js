(() => {
  // 문구: 한국어는 data.js, 영어는 data.en.js. 언어 버튼으로 바꿉니다.
  const DATA = { ko: window.PORTFOLIO, en: window.PORTFOLIO_EN };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const br = (s) => esc(s).replace(/\n/g, "<br>");
  // 본문 표기: **굵게**, {강조색}, 줄바꿈(\n)
  const rich = (s) =>
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\{(.+?)\}/g, "<em>$1</em>")
      .replace(/\n/g, "<br>");
  // 문자열 하나 또는 배열(한 칸이 한 단락)을 <p> 단락으로 만듭니다.
  const paras = (v) => [].concat(v || []).map((p) => `<p>${rich(p)}</p>`).join("");
  // 첫 화면 소개글: 글은 평소처럼 이어 씁니다. 다만 [ ]로 묶은 구절은 한 덩어리로 다뤄,
  // 줄 끝에서 어색하게 갈라질 때만 구절째 다음 줄로 넘깁니다(.nb, 스타일은 style.css).
  // 굵게(**) 표시는 [ ] 안에서 열고 닫습니다.
  const introParas = (v) =>
    [].concat(v || []).map((p) => `<p>${rich(p).replace(/\[(.+?)\]/g, '<span class="nb">$1</span>')}</p>`).join("");
  // 선 아이콘 (24×24, 선 굵기는 CSS .ic에서 정합니다)
  const ICON = {
    shield: '<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6l7-3z"/><path d="M9 12l2.2 2.2L15 10.4"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    layers: '<path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"/><path d="M3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.5M8.2 13.2l7.6 4.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7.5l8.5 6 8.5-6"/>',
    phone: '<path d="M6.6 3h3.1l1.5 4.2-2 1.4a12.5 12.5 0 0 0 6.2 6.2l1.4-2 4.2 1.5v3.1a2 2 0 0 1-2.1 2A17.5 17.5 0 0 1 4.6 5.1 2 2 0 0 1 6.6 3z"/>',
    // 링크드인 로고: 다른 아이콘(선)과 달리 면으로 채우고, 크기를 맞추려고 조금 줄였습니다.
    linkedin:
      '<path fill="currentColor" stroke="none" transform="translate(3 3) scale(.75)" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
  };
  const icon = (name) => (ICON[name] ? `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>` : "");
  const num = (n) => String(n).padStart(2, "0");
  // "A · B" → 구절 단위로만 줄이 바뀌도록 묶습니다.
  const phrases = (s) =>
    String(s ?? "")
      .split(" · ")
      .map((t, k, a) => `<span class="ln">${esc(t)}${k < a.length - 1 ? " ·" : ""}</span>`)
      .join(" ");

  // 언어 정하기: 주소의 ?lang=en → 지난번에 고른 언어 → 한국어 순서
  const memo = {
    get: () => { try { return localStorage.getItem("lang"); } catch (e) { return null; } },
    set: (v) => { try { localStorage.setItem("lang", v); } catch (e) { /* 저장이 막힌 브라우저에서는 이번 화면에만 적용 */ } },
  };
  let lang = [new URLSearchParams(location.search).get("lang"), memo.get()].find((v) => v && DATA[v]) || "ko";
  let D = DATA[lang];
  let U = D.ui;

  // 화면에 나타날 때 떠오르는 효과
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
    { threshold: 0.12 }
  );

  // 영상 카드: 썸네일 + 제목. 누르면 새 탭에서 영상이 열립니다.
  const videoCard = (v) => {
    const id = (String(v.url).match(/(?:[?&]v=|youtu\.be\/|\/embed\/)([\w-]{11})/) || [])[1];
    const thumb = v.thumb || (id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : "");
    return `<a class="ob__video" href="${esc(v.url)}" target="_blank" rel="noopener">
      <span class="ob__video-thumb">${thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy">` : ""}<i aria-hidden="true"></i></span>
      <span class="ob__video-text"><small>${esc(v.label || U.video)}</small><strong>${esc(v.title)}</strong><em>${esc(v.note || "YouTube")} ↗</em></span>
    </a>`;
  };
  // 증빙 문서 카드: 문서 윗부분 미리보기 + 제목. 누르면 문서 전체가 크게 보입니다.
  const docCard = (d) => `<button class="ob__video ob__doc" type="button" data-zoom="${esc(d.src)}" data-cap="${esc(d.cap || d.title)}">
      <span class="ob__video-thumb ob__doc-thumb"><img src="${esc(d.thumb || d.src)}" alt="" loading="lazy"></span>
      <span class="ob__video-text"><small>${esc(d.label || U.doc)}</small><strong>${esc(d.title)}</strong><em>${esc(d.note || U.zoom)}</em></span>
    </button>`;
  // 화면 그림 묶음: 작은 미리보기 + 짧은 설명. 누르면 크게 보입니다. (교육 · 교육 중 프로젝트의 자세히 보기 안)
  const shotStrip = (list) =>
    (list || []).length
      ? `<div class="shots">${list
          .map(
            (s) => `<button class="shot" type="button" data-zoom="${esc(s.src)}" data-cap="${esc(s.cap || s.label)}" data-wide>
          <img src="${esc(s.thumb || s.src)}" alt=""><span>${esc(s.label)}</span></button>`
          )
          .join("")}</div>`
      : "";
  // 사업 블록: 이름 · 기관 · 역할(또는 결과) · 추가 항목(facts) · 영상/증빙 문서(선택)
  const projectBlock = (p) => `<div class="ob__proj">
      <h4>${esc(p.name)}${p.kind ? ` <span>${esc(p.kind)}</span>` : ""}</h4>
      <dl>
        ${p.org ? `<div><dt>${esc(p.orgLabel || U.org)}</dt><dd><strong>${esc(p.org)}</strong></dd></div>` : ""}
        ${p.role ? `<div><dt>${esc(p.roleLabel || U.role)}</dt><dd><b${p.roleTone ? ` class="is-${esc(p.roleTone)}"` : ""}>${esc(p.role)}</b>${rich(p.scope || "")}</dd></div>` : ""}
        ${(p.facts || []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${rich(v)}</dd></div>`).join("")}
      </dl>
      ${p.video ? videoCard(p.video) : ""}
      ${p.doc ? docCard(p.doc) : ""}
    </div>`;

  // 화면 전체를 지금 언어의 문구로 채웁니다. 언어를 바꿀 때마다 다시 부릅니다.
  const render = () => {
    D = DATA[lang];
    U = D.ui;
    const P = D.profile;
    document.documentElement.lang = lang;
    document.title = D.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = D.meta.description;
    document.querySelectorAll("[data-slogan]").forEach((el) => (el.textContent = D.meta.slogan));

    // 메뉴와 버튼 이름표
    document.querySelectorAll("#navLinks a").forEach((a, i) => (a.textContent = U.nav[i]));
    $("burger").setAttribute("aria-label", U.menu);
    $("badge").setAttribute("aria-label", U.flip);
    $("modalClose").setAttribute("aria-label", U.close);
    $("modalPrev").setAttribute("aria-label", U.prev);
    $("modalNext").setAttribute("aria-label", U.next);
    $("lightbox").setAttribute("aria-label", U.zoomAria);
    $("lightboxClose").setAttribute("aria-label", U.close);
    $("langBtn").setAttribute("aria-label", U.langAria);
    $("langBtn").querySelectorAll("[data-lang]").forEach((s) => s.classList.toggle("is-on", s.dataset.lang === lang));

    // Hero
    $("headline").innerHTML = D.hero.headline.map((l) => esc(l).replace(/\{(.+?)\}/g, "<em>$1</em>")).join("<br>");
    $("intro").innerHTML = introParas(D.hero.intro);
    $("stats").innerHTML = D.hero.stats
      .map(
        (s) => `<div class="stat"><strong>${esc(s.value)}</strong><b>${esc(s.label)}</b>
      <span>${esc(s.desc)}</span>${s.period ? `<span>${esc(s.period)}</span>` : ""}</div>`
      )
      .join("");
    $("keywords").innerHTML = D.hero.keywords.map((k) => `<li>${esc(k)}</li>`).join("");

    // Badge (front: photo / back: resume)
    const photo = P.photo
      ? `<img src="${esc(P.photo)}" alt="${esc(P.name)}">`
      : `<div class="badge__initial">${esc(P.initial || P.name.slice(0, 1))}</div>`;
    $("badgeFront").innerHTML = `
    <div class="badge__head"><span>RESUME</span><span>↻</span></div>
    <div class="badge__photo">${photo}</div>
    <div class="badge__info"><h3>${esc(P.name)}</h3>
      <dl>${P.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></div>
    <div class="badge__foot">${esc(D.meta.slogan)}</div>`;
    const rows = (list) =>
      list
        .map(
          (r) => `<li><time>${esc(r.period)}</time><div><b>${esc(r.org)}</b><span>${esc(r.pos)}</span>
        ${[r.len, r.tag].filter(Boolean).map((t) => `<i>${esc(t)}</i>`).join("")}</div></li>`
        )
        .join("");
    $("badgeBack").innerHTML = `
    <div class="badge__head"><span>RESUME</span><span>↻</span></div>
    <div class="resume">
      <h3>${esc(P.name)}</h3><p class="resume__sub">${esc(P.sub)}</p>
      <h4>${esc(U.career)} <small>${esc(P.totalCareer)}</small></h4><ul>${rows(P.careers)}</ul>
      <h4>${esc(U.education)}</h4><ul>${rows(P.educations)}</ul>
      <h4>${esc(P.certsLabel)}</h4><ul>${P.certs
        .map((c) => `<li><time>${esc(c.date)}</time><div><b>${esc(c.name)}</b><span>${esc(c.issuer)}</span></div></li>`)
        .join("")}</ul>
    </div>
    <div class="badge__foot">${esc(D.meta.slogan)}</div>`;

    // About
    $("aboutTitle").textContent = D.about.title;
    $("aboutLead").innerHTML = rich(D.about.lead);
    $("timeline").innerHTML = D.about.steps
      .map(
        (s) => `<li><div class="tl__when">${br(s.when)}</div><div class="tl__dot"></div>
      <div class="tl__body"><p class="tl__role">${esc(s.role)}${s.len ? ` <small>${esc(s.len)}</small>` : ""}</p>
      <h3>${esc(s.title)}</h3><div class="tl__text">${paras(s.body)}</div></div></li>`
      )
      .join("");
    $("aboutClosing").innerHTML = paras(D.about.closing);

    // Work
    $("workTitle").textContent = D.work.title;
    $("workLead").innerHTML = rich(D.work.lead);
    $("books").innerHTML = D.work.items
      .map(
        (w, i) => `<article class="book"><button class="book__cover" type="button" data-i="${i}" aria-label="${num(i + 1)} ${esc(w.title.replace(/\n/g, " "))} ${esc(U.open)}">
        <span class="book__frame">
          <span class="book__cat">${num(i + 1)} — ${esc(w.category)}</span>
          <span class="book__title">${br(w.coverTitle || w.title)}</span>
          <span class="book__meta"><span>${phrases(w.sub)}</span><i class="book__arrow">↗</i></span>
        </span>
      </button><p>${rich(w.summary)}</p></article>`
      )
      .join("");

    // 교육 · 교육 중 프로젝트: 왼쪽에 기관, 오른쪽에 내용. detail이 있는 줄에는 "상세 보기" 버튼이 붙습니다.
    const E = D.edu;
    $("edu").hidden = !E;
    if (E) {
      $("eduTitle").textContent = E.title;
      $("eduLead").innerHTML = rich(E.lead);
      $("eduList").innerHTML = E.groups
        .map(
          (g, gi) => `<section class="edu__group"><div class="edu__org"><h4>${esc(g.org)}</h4><p>${esc(g.meta)}</p></div>
        <div class="edu__rows">${g.rows
          .map(
            (r, ri) => `<div class="edu__row"><p class="edu__label">${esc(r.label)}</p><div>
            ${r.title ? `<h5>${esc(r.title)}</h5>` : ""}
            ${r.body ? `<p>${rich(r.body)}</p>` : ""}
            ${(r.tags || []).length ? `<ul class="edu__tags">${r.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
            ${r.note ? `<p class="edu__note">${esc(r.note)}</p>` : ""}
            ${r.detail ? `<button class="edu__open" type="button" data-edu="${gi}-${ri}">${esc(U.more)} ↗</button>` : ""}
          </div></div>`
          )
          .join("")}</div></section>`
        )
        .join("");
    }

    // Fit
    $("fitTitle").textContent = D.fit.title;
    $("fitLead").innerHTML = rich(D.fit.lead);
    $("fitList").innerHTML = D.fit.items
      .map(
        (f, i) => `<li><span class="fit__no">${num(i + 1)}</span><div><h3>${esc(f.title)}</h3><p>${rich(f.body)}</p>
      <div class="fit__tags">${f.projects.map((n) => `<button data-i="${n - 1}">PROJECT ${num(n)}</button>`).join("")}</div></div></li>`
      )
      .join("");

    // Values
    $("quote").innerHTML = rich(D.values.quote);
    $("valuesBody").innerHTML = paras(D.values.body);
    $("valuesList").innerHTML = D.values.items
      .map((v) => `<article class="value">${icon(v.icon)}<h3>${br(v.title)}</h3><p>${rich(v.body)}</p></article>`)
      .join("");

    // Contact
    const C = D.contact;
    $("contactLead").innerHTML = rich(C.lead);
    $("contactSub").innerHTML = rich(C.sub);
    $("contactName").textContent = P.name;
    $("contactLinks").innerHTML = [
      C.email && `<a href="mailto:${esc(C.email)}">${icon("mail")}${esc(C.email)}</a>`,
      C.phone && `<a href="tel:${esc(C.phone.replace(/[^\d+]/g, ""))}">${icon("phone")}${esc(C.phone)}</a>`,
      C.linkedin && `<a href="${esc(C.linkedin)}" target="_blank" rel="noopener">${icon("linkedin")}LinkedIn</a>`,
      ...(C.links || []).map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`),
    ]
      .filter(Boolean)
      .join("");
    $("copy").textContent = `© ${new Date().getFullYear()} ${P.name} · PORTFOLIO`;

    document.querySelectorAll(".timeline li, .book, .edu__group, .fit li, .value, .stat").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  };
  render();

  // 언어 버튼: 누르면 한국어 ↔ 영어. 고른 언어는 기억해 두고, 영어일 때는 주소에 ?lang=en이 붙습니다.
  if (!DATA.en) $("langBtn").hidden = true;
  $("langBtn").addEventListener("click", () => {
    const anchor = [...document.querySelectorAll("main > section")].filter((s) => s.getBoundingClientRect().top <= 80).pop();
    const before = anchor ? anchor.getBoundingClientRect().top : 0;
    lang = lang === "ko" ? "en" : "ko";
    memo.set(lang);
    const url = new URL(location.href);
    if (lang === "ko") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    render();
    // 보고 있던 영역이 그대로 보이도록 스크롤 위치를 맞춥니다.
    if (anchor) scrollTo({ top: scrollY + anchor.getBoundingClientRect().top - before, behavior: "instant" });
  });

  // Badge: 누르거나 마우스를 올리면 뒤집힙니다.
  $("badge").addEventListener("click", () => $("badge").classList.toggle("is-flipped"));
  if (matchMedia("(hover:hover)").matches) {
    $("badge").addEventListener("mouseenter", () => $("badge").classList.add("is-flipped"));
    $("badge").addEventListener("mouseleave", () => $("badge").classList.remove("is-flipped"));
  }

  // 펼친 책: 책장의 책(openWork)과 교육 중 프로젝트(openEdu)가 같은 틀(showBook)을 씁니다.
  const modal = $("modal");
  let cur = 0;
  const showBook = (eyebrow, w) => {
    $("modalBody").innerHTML = `
      <div class="ob__page ob__page--l">
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h2>${br(w.title)}</h2>
        <div class="ob__lead">${paras(w.detail.lead || w.summary)}</div>
        <p class="ob__role"><b>${esc(w.detail.role)}</b><span>${esc(w.detail.period)}</span></p>
        ${(w.detail.tasks || []).length ? `<ul class="ob__tasks">${w.detail.tasks.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="ob__page ob__page--r">${w.detail.sections
        .map(
          (s) => `<section><h3>${esc(s.h)}</h3>${(s.projects || []).map(projectBlock).join("")}
          ${s.note ? `<p class="ob__note">${rich(s.note)}</p>` : ""}
          ${(s.kpis || []).length ? `<div class="ob__kpis">${s.kpis.map((k) => `<div class="ob__kpi"><small>${esc(k.label)}</small><strong>${esc(k.value)}</strong>${k.target ? `<em>${esc(k.target)}</em>` : ""}</div>`).join("")}</div>` : ""}
          ${(s.items || []).length ? `<ul>${s.items.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>` : ""}
          ${shotStrip(s.shots)}
          ${s.video ? videoCard(s.video) : ""}
          ${[].concat(s.doc || [], s.docs || []).map(docCard).join("")}
          ${(s.images || []).length ? `<div class="ob__gal">${s.images.map((u) => `<img src="${esc(u)}" alt="" loading="lazy">`).join("")}</div>` : ""}
          ${(s.links || []).length ? `<p class="ob__links">${s.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</p>` : ""}</section>`
        )
        .join("")}${w.detail.foot ? `<p class="ob__foot">${rich(w.detail.foot)}</p>` : ""}</div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  };
  const openWork = (i) => {
    const n = D.work.items.length;
    cur = (i + n) % n;
    const w = D.work.items[cur];
    modal.classList.remove("is-single");
    $("modalCount").textContent = `${num(cur + 1)} / ${num(n)}`;
    showBook(`${num(cur + 1)} — ${w.category}`, w);
  };
  // 교육 중 프로젝트는 한 건씩 열리므로 이전·다음 버튼을 숨깁니다. key는 "묶음 번호-줄 번호"입니다.
  const openEdu = (key) => {
    const [g, r] = key.split("-").map(Number);
    const d = D.edu.groups[g].rows[r].detail;
    modal.classList.add("is-single");
    showBook(d.category, { title: d.title, detail: d });
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-i]");
    const u = e.target.closest("[data-edu]");
    if (t) openWork(+t.dataset.i);
    else if (u) openEdu(u.dataset.edu);
    if (e.target === modal) modal.close();
  });
  $("modalClose").addEventListener("click", () => modal.close());
  $("modalPrev").addEventListener("click", () => openWork(cur - 1));
  $("modalNext").addEventListener("click", () => openWork(cur + 1));
  modal.addEventListener("keydown", (e) => {
    if (modal.classList.contains("is-single")) return;
    if (e.key === "ArrowLeft") openWork(cur - 1);
    if (e.key === "ArrowRight") openWork(cur + 1);
  });

  // 증빙 문서 크게 보기: 카드를 누르면 열리고, 바깥쪽·닫기 버튼·Esc로 닫힙니다.
  const lightbox = $("lightbox");
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (z) {
      $("lightboxImg").src = z.dataset.zoom;
      $("lightboxImg").alt = z.dataset.cap || "";
      $("lightboxCap").textContent = z.dataset.cap || "";
      lightbox.classList.toggle("is-wide", z.hasAttribute("data-wide")); // 화면 그림은 문서보다 넓게 보여 줍니다.
      lightbox.showModal();
    } else if (e.target === lightbox) lightbox.close();
  });
  $("lightboxClose").addEventListener("click", () => lightbox.close());

  // Nav state
  const nav = $("nav");
  const onScroll = () => nav.classList.toggle("is-solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const links = [...document.querySelectorAll("#navLinks a")];
  const burger = $("burger");
  burger.addEventListener("click", () => burger.setAttribute("aria-expanded", $("navLinks").classList.toggle("is-open")));
  links.forEach((a) => a.addEventListener("click", () => ($("navLinks").classList.remove("is-open"), burger.setAttribute("aria-expanded", false))));
  const spy = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && links.forEach((a) => a.classList.toggle("is-on", a.getAttribute("href") === "#" + e.target.id))),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["about", "work", "fit", "values", "contact"].forEach((id) => spy.observe($(id)));
})();
