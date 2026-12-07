/* Builds the website from window.BAND (content.js).
   You shouldn't need to edit this file to change your content. */
(function () {
  "use strict";

  var B = window.BAND;
  var main = document.getElementById("main");
  if (!B) {
    main.innerHTML = '<p class="config-error">content.js could not be loaded. It may contain a typo, such as a missing comma or quote. Open your browser\'s developer console to see the line with the problem.</p>';
    return;
  }

  /* ---------------------------------------------------------------- utils */
  var L = Object.assign({
    menu: "Menu", close: "Close", listen: "Listen", tickets: "Tickets", soldOut: "Sold out",
    pastShows: "Past shows", upcoming: "Upcoming", discography: "Earlier releases", videos: "Videos",
    playVideo: "Play video", timeline: "Timeline", members: "The band", pressKit: "Download press kit",
    follow: "Follow us", formName: "Your name", formEmail: "Your email", formMessage: "Message",
    formSend: "Send message", formSending: "Sending…", formSent: "Message sent.",
    formError: "Your message couldn't be sent. Please email us directly instead.", backToTop: "Back to top"
  }, B.labels || {});

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") el.className = v;
        else if (k === "text") el.textContent = v;
        else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? "" : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { append(el, x); });
    else el.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
  }
  function has(list) { return Array.isArray(list) && list.length > 0; }

  function safeUrl(u) {
    u = String(u || "").trim();
    if (/^(https?:|mailto:|tel:|#|\/|\.\/|images\/|[\w-]+\.(html|pdf))/i.test(u)) return u;
    if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(u)) return "https://" + u; // "instagram.com/band"
    return "#";
  }
  function isExternal(u) { return /^https?:/i.test(u) && u.indexOf(location.host || "\u0000") === -1; }
  function link(label, url, cls) {
    var href = safeUrl(url);
    return h("a", {
      class: cls, href: href,
      target: isExternal(href) ? "_blank" : null,
      rel: isExternal(href) ? "noopener" : null
    }, label);
  }

  // Tiny formatter: **bold**, *italic*, [text](url)
  function rich(text) {
    var frag = document.createDocumentFragment();
    String(text || "").split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g).forEach(function (part) {
      var m;
      if (!part) return;
      if ((m = part.match(/^\*\*([^*]+)\*\*$/))) frag.appendChild(h("strong", null, m[1]));
      else if ((m = part.match(/^\*([^*]+)\*$/))) frag.appendChild(h("em", null, m[1]));
      else if ((m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/))) frag.appendChild(link(m[1], m[2]));
      else frag.appendChild(document.createTextNode(part));
    });
    return frag;
  }

  var duoCount = 0;
  // A photo printed in two inks. reveal: show true colors on hover/focus.
  function photo(src, alt, opts) {
    opts = opts || {};
    var variant = opts.variant || (duoCount++ % 2 ? "b" : "a");
    var img = h("img", { src: src, alt: alt || "", loading: opts.eager ? "eager" : "lazy", decoding: "async" });
    var wrap = h("div", { class: "photo photo--" + variant + (opts.reveal ? " photo--reveal" : "") + (opts.cls ? " " + opts.cls : "") }, img);
    if (opts.reveal) wrap.appendChild(h("img", { class: "photo__color", src: src, alt: "", loading: "lazy", "aria-hidden": "true" }));
    return wrap;
  }

  function section(id, heading, cls) {
    var titleId = id + "-title";
    var s = h("section", { id: id, class: "section " + (cls || ""), "aria-labelledby": titleId });
    s.appendChild(h("h2", { class: "section__title", id: titleId }, heading));
    return s;
  }

  /* ---------------------------------------------------------------- theme */
  (function theme() {
    var t = B.theme || {};
    var root = document.documentElement;
    root.dataset.theme = t.preset || "midnight";
    if (t.duotone === false) root.dataset.duotone = "off";
    var c = t.colors || {};
    var map = { background: "--bg", text: "--text", ink1: "--ink-1", ink2: "--ink-2" };
    Object.keys(map).forEach(function (k) { if (c[k]) root.style.setProperty(map[k], c[k]); });
    if (c.mode) root.dataset.mode = c.mode;
  })();

  /* ---------------------------------------------------------------- head */
  (function meta() {
    document.title = B.name + (B.tagline ? " | " + B.tagline : "");
    var d = document.querySelector('meta[name="description"]');
    if (d && B.description) d.setAttribute("content", B.description);
    if (B.locale) document.documentElement.lang = B.locale.split("-")[0];
    if (!document.querySelector('link[rel="icon"]')) {
      var ink = getComputedStyle(document.documentElement).getPropertyValue("--ink-1").trim() || "#ff4fa3";
      var bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#191c4a";
      var letter = (B.name || "?").replace(/^the\s+/i, "").charAt(0).toUpperCase();
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="' + bg + '"/><text x="32" y="50" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="46" text-anchor="middle" fill="' + ink + '">' + letter.replace(/[<&]/g, "") + "</text></svg>";
      document.head.appendChild(h("link", { rel: "icon", href: "data:image/svg+xml," + encodeURIComponent(svg) }));
    }
  })();

  /* ---------------------------------------------------------------- nav */
  var navItems = [];
  document.querySelectorAll('[data-bind="name"]').forEach(function (el) { el.textContent = B.name; });

  /* ---------------------------------------------------------------- hero */
  function buildHero() {
    var hero = B.hero || {};
    var name = B.name || "";
    var title = h("h1", { class: "hero__name" },
      h("span", { class: "hero__ink hero__ink--a" }, name),
      h("span", { class: "hero__ink hero__ink--b", "aria-hidden": "true" }, name)
    );
    var el = h("section", { class: "hero", "aria-label": name },
      hero.image ? photo(hero.image, hero.imageAlt, { variant: "a", eager: true, cls: "hero__photo" }) : null,
      h("div", { class: "hero__body" },
        title,
        h("div", { class: "hero__foot" },
          h("p", { class: "hero__tagline" },
            B.tagline || "",
            B.location ? h("span", { class: "hero__location" }, B.location) : null
          ),
          has(hero.buttons) ? h("div", { class: "hero__actions" }, hero.buttons.map(function (b, i) {
            return link(b.label, b.href, "button" + (i ? " button--ghost" : ""));
          })) : null
        )
      )
    );
    return el;
  }

  // Scale the band name so it fills the width of the page, like a poster.
  function fitName() {
    var h1 = document.querySelector(".hero__name");
    if (!h1) return;
    var probe = h1.querySelector(".hero__ink--a");
    h1.style.fontSize = "100px";
    h1.classList.remove("is-wrapped");
    var avail = h1.clientWidth;
    var natural = probe.scrollWidth;
    if (!natural) return;
    var size = 100 * avail / natural * 0.99;
    var maxSize = window.innerHeight * 0.42;
    var minSize = Math.min(72, window.innerWidth * 0.16);
    if (size < minSize) { h1.classList.add("is-wrapped"); size = minSize; }
    h1.style.fontSize = Math.min(size, maxSize) + "px";
  }

  /* ---------------------------------------------------------------- music */
  function toEmbed(url) {
    if (!url) return null;
    var m;
    if ((m = url.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(album|track|playlist|artist|episode|show)\/([A-Za-z0-9]+)/)))
      return { src: "https://open.spotify.com/embed/" + m[1] + "/" + m[2] + "?theme=0", height: m[1] === "track" ? 152 : 352, title: "Spotify player" };
    if ((m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube(?:-nocookie)?\.com\/embed\/)([\w-]{11})/)))
      return { src: "https://www.youtube-nocookie.com/embed/" + m[1], ratio: true, title: "YouTube player" };
    if (/bandcamp\.com\/EmbeddedPlayer/.test(url)) return { src: url, height: /size=small/.test(url) ? 42 : 120, title: "Bandcamp player" };
    if (/w\.soundcloud\.com\/player/.test(url)) return { src: url, height: 166, title: "SoundCloud player" };
    if ((m = url.match(/^https:\/\/soundcloud\.com\/.+/)))
      return { src: "https://w.soundcloud.com/player/?url=" + encodeURIComponent(url) + "&color=%23ff4fa3&visual=false", height: 166, title: "SoundCloud player" };
    if (/music\.apple\.com/.test(url))
      return { src: url.replace("//music.apple.com", "//embed.music.apple.com"), height: 450, title: "Apple Music player" };
    return { src: url, height: 352, title: "Music player" };
  }

  function linkList(links, cls) {
    if (!has(links)) return null;
    return h("ul", { class: "linklist " + (cls || "") }, links.map(function (l) {
      return h("li", null, link(l.label, l.url));
    }));
  }

  function buildMusic() {
    var M = B.music;
    if (!M || (!M.featured && !has(M.releases) && !has(M.videos))) return null;
    var s = section("music", M.heading || "Music");
    navItems.push(["music", M.heading || "Music"]);

    var f = M.featured;
    if (f) {
      var e = toEmbed(f.embed);
      s.appendChild(h("article", { class: "release-feature" },
        f.cover ? photo(f.cover, "Cover of " + f.title, { variant: "a", cls: "release-feature__cover" }) : null,
        h("div", { class: "release-feature__body" },
          h("p", { class: "release-feature__meta" }, [f.type, f.year].filter(Boolean).join(", ")),
          h("h3", { class: "release-feature__title" }, f.title),
          f.description ? h("p", { class: "release-feature__text" }, rich(f.description)) : null,
          e ? h("div", { class: "embed" + (e.ratio ? " embed--video" : "") },
            h("iframe", { src: e.src, title: e.title, height: e.ratio ? null : e.height, loading: "lazy", allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture", allowfullscreen: true })) : null,
          linkList(f.links, "linklist--buttons")
        )
      ));
    }

    if (has(M.releases)) {
      s.appendChild(h("h3", { class: "subhead" }, L.discography));
      s.appendChild(h("ul", { class: "releases" }, M.releases.map(function (r) {
        return h("li", { class: "release" },
          r.cover ? photo(r.cover, "Cover of " + r.title, { cls: "release__cover" }) : h("div", { class: "release__cover" }),
          h("div", { class: "release__info" },
            h("p", { class: "release__title" }, r.title),
            h("p", { class: "release__meta" }, [r.type, r.year].filter(Boolean).join(", "))
          ),
          linkList(r.links, "release__links")
        );
      })));
    }

    if (has(M.videos)) {
      s.appendChild(h("h3", { class: "subhead" }, L.videos));
      s.appendChild(h("div", { class: "videos" }, M.videos.map(function (v) {
        var id = String(v.youtube || "").replace(/.*(?:v=|youtu\.be\/|embed\/)/, "").slice(0, 11);
        var thumb = v.thumbnail || ("https://i.ytimg.com/vi/" + id + "/hqdefault.jpg");
        var frame = h("div", { class: "video__frame" });
        var btn = h("button", {
          class: "video__play", type: "button", "aria-label": L.playVideo + ": " + v.title,
          onclick: function () {
            frame.replaceChildren(h("iframe", {
              src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1",
              title: v.title, allow: "autoplay; encrypted-media; fullscreen; picture-in-picture", allowfullscreen: true
            }));
          }
        }, photo(thumb, "", { cls: "video__thumb" }), h("span", { class: "video__icon", "aria-hidden": "true" }));
        frame.appendChild(btn);
        return h("figure", { class: "video" }, frame, h("figcaption", null, v.title));
      })));
    }
    return s;
  }

  /* ---------------------------------------------------------------- shows */
  function parseDate(s) {
    var p = String(s).split("-").map(Number);
    return new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
  }

  function buildShows() {
    var S = B.shows;
    if (!S) return null;
    var list = (S.list || []).map(function (x) { return Object.assign({ _d: parseDate(x.date) }, x); });
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var upcoming = list.filter(function (x) { return x._d >= today; }).sort(function (a, b) { return a._d - b._d; });
    var past = list.filter(function (x) { return x._d < today; }).sort(function (a, b) { return b._d - a._d; });

    var s = section("shows", S.heading || "Shows");
    navItems.push(["shows", S.heading || "Shows"]);
    var loc = B.locale || undefined;
    var fmtDay = new Intl.DateTimeFormat(loc, { day: "numeric" });
    var fmtMon = new Intl.DateTimeFormat(loc, { month: "short" });
    var fmtYear = new Intl.DateTimeFormat(loc, { year: "numeric" });
    var fmtFull = new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    function row(x, isPast) {
      var action = null;
      if (!isPast) {
        if (x.soldOut) action = h("span", { class: "show__status" }, L.soldOut);
        else if (x.tickets) action = link(L.tickets, x.tickets, "button button--small");
      }
      return h("li", { class: "show" + (isPast ? " show--past" : "") },
        h("time", { class: "show__date", datetime: x.date, title: fmtFull.format(x._d) },
          h("span", { class: "show__day" }, fmtDay.format(x._d)),
          h("span", { class: "show__month" }, fmtMon.format(x._d).replace(".", "")),
          isPast || x._d.getFullYear() !== today.getFullYear() ? h("span", { class: "show__year" }, fmtYear.format(x._d)) : null
        ),
        h("div", { class: "show__place" },
          h("p", { class: "show__city" }, x.city),
          h("p", { class: "show__venue" }, [x.venue, x.note].filter(Boolean).join(", "))
        ),
        action ? h("div", { class: "show__action" }, action) : null
      );
    }

    if (upcoming.length) s.appendChild(h("ol", { class: "shows" }, upcoming.map(function (x) { return row(x, false); })));
    else s.appendChild(h("p", { class: "empty" }, rich(S.emptyText || "No shows announced right now.")));

    if (S.showPast && past.length) {
      s.appendChild(h("details", { class: "past-shows" },
        h("summary", null, L.pastShows + " (" + past.length + ")"),
        h("ol", { class: "shows shows--past" }, past.map(function (x) { return row(x, true); }))
      ));
    }
    return s;
  }

  /* ---------------------------------------------------------------- about */
  function buildAbout() {
    var A = B.about;
    if (!A) return null;
    var s = section("about", A.heading || "About", "section--about");
    navItems.push(["about", A.heading || "About"]);

    s.appendChild(h("div", { class: "about" },
      h("div", { class: "about__story" }, (A.paragraphs || []).map(function (p) { return h("p", null, rich(p)); })),
      has(A.timeline) ? h("div", { class: "about__timeline" },
        h("h3", { class: "subhead" }, L.timeline),
        h("ol", { class: "timeline" }, A.timeline.map(function (t) {
          return h("li", null, h("span", { class: "timeline__year" }, t.year), h("span", { class: "timeline__text" }, rich(t.text)));
        }))
      ) : null
    ));

    if (has(A.members)) {
      s.appendChild(h("h3", { class: "subhead" }, L.members));
      s.appendChild(h("ul", { class: "members" }, A.members.map(function (m, i) {
        return h("li", { class: "member" },
          m.photo ? photo(m.photo, m.name, { variant: i % 2 ? "b" : "a", cls: "member__photo" }) : null,
          h("p", { class: "member__name" }, m.name),
          m.role ? h("p", { class: "member__role" }, m.role) : null
        );
      })));
    }
    return s;
  }

  function buildPress() {
    if (!has(B.press)) return null;
    return h("section", { class: "press", "aria-label": "Press" },
      h("ul", null, B.press.map(function (p) {
        return h("li", null, h("blockquote", null, h("p", null, rich(p.quote))), p.source ? h("p", { class: "press__source" }, p.source) : null);
      }))
    );
  }

  /* ---------------------------------------------------------------- gallery */
  var galleryItems = [];
  function buildGallery() {
    var G = B.gallery;
    var imgs = G && (Array.isArray(G) ? G : G.images);
    if (!has(imgs)) return null;
    var heading = (G && G.heading) || "Photos";
    var s = section("gallery", heading);
    navItems.push(["gallery", heading]);
    galleryItems = imgs;
    s.appendChild(h("ul", { class: "gallery" }, imgs.map(function (g, i) {
      return h("li", null, h("button", {
        class: "gallery__item", type: "button",
        "aria-label": (g.alt || "Photo " + (i + 1)) + " (open larger)",
        onclick: function () { openLightbox(i); }
      }, photo(g.src, g.alt, { variant: i % 3 === 1 ? "b" : "a", reveal: true })));
    })));
    return s;
  }

  var lb = document.querySelector(".lightbox");
  var lbIndex = 0;
  function showLightbox(i) {
    lbIndex = (i + galleryItems.length) % galleryItems.length;
    var g = galleryItems[lbIndex];
    var img = lb.querySelector(".lightbox__img");
    img.src = g.src; img.alt = g.alt || "";
    lb.querySelector(".lightbox__caption").textContent = g.caption || "";
    lb.querySelector(".lightbox__count").textContent = (lbIndex + 1) + " / " + galleryItems.length;
  }
  function openLightbox(i) {
    showLightbox(i);
    if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    document.documentElement.classList.add("no-scroll");
  }
  function closeLightbox() {
    if (typeof lb.close === "function") lb.close(); else lb.removeAttribute("open");
  }
  lb.addEventListener("close", function () {
    document.documentElement.classList.remove("no-scroll");
    var btn = document.querySelectorAll(".gallery__item")[lbIndex];
    if (btn) btn.focus();
  });
  lb.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
  lb.querySelector(".lightbox__close").setAttribute("aria-label", L.close);
  lb.querySelector(".lightbox__prev").addEventListener("click", function () { showLightbox(lbIndex - 1); });
  lb.querySelector(".lightbox__next").addEventListener("click", function () { showLightbox(lbIndex + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  lb.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
  });
  var touchX = null;
  lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showLightbox(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------------------------------------------------------------- contact */
  function socialList(cls) {
    if (!has(B.social)) return null;
    return h("ul", { class: "social " + (cls || "") }, B.social.map(function (x) {
      return h("li", null, link(x.label, x.url));
    }));
  }

  function buildContact() {
    var C = B.contact;
    if (!C) return null;
    var s = section("contact", C.heading || "Contact", "section--contact");
    navItems.push(["contact", C.heading || "Contact"]);

    var people = h("dl", { class: "contacts" }, (C.people || []).map(function (p) {
      return h("div", { class: "contact" },
        h("dt", null, p.label),
        h("dd", null,
          p.name ? h("span", { class: "contact__name" }, p.name) : null,
          p.email ? link(p.email, "mailto:" + p.email, "contact__email") : null,
          p.phone ? link(p.phone, "tel:" + p.phone.replace(/[^\d+]/g, ""), "contact__phone") : null
        )
      );
    }));

    var form = null;
    if (C.formEndpoint) {
      var status = h("p", { class: "form__status", role: "status" });
      var submit = h("button", { class: "button", type: "submit" }, L.formSend);
      form = h("form", { class: "form", action: C.formEndpoint, method: "POST" },
        h("label", null, h("span", null, L.formName), h("input", { name: "name", type: "text", autocomplete: "name", required: true })),
        h("label", null, h("span", null, L.formEmail), h("input", { name: "email", type: "email", autocomplete: "email", required: true })),
        h("label", null, h("span", null, L.formMessage), h("textarea", { name: "message", rows: "5", required: true })),
        h("input", { type: "text", name: "_gotcha", class: "visually-hidden", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" }),
        submit, status
      );
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        submit.disabled = true; submit.textContent = L.formSending; status.textContent = "";
        fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error(r.status);
            form.reset(); status.textContent = L.formSent; status.className = "form__status is-ok";
          })
          .catch(function () { status.textContent = L.formError; status.className = "form__status is-error"; })
          .then(function () { submit.disabled = false; submit.textContent = L.formSend; });
      });
    }

    s.appendChild(h("div", { class: "contact-grid" },
      h("div", null,
        C.intro ? h("p", { class: "lede" }, rich(C.intro)) : null,
        people,
        C.pressKit ? link(L.pressKit, C.pressKit, "button button--ghost") : null
      ),
      form,
      has(B.social) ? h("div", { id: "social", class: "follow" }, h("h3", { class: "subhead" }, L.follow), socialList("social--big")) : null
    ));
    return s;
  }

  function buildFooter() {
    var f = document.querySelector(".site-footer");
    f.appendChild(h("div", { class: "footer__inner" },
      h("p", { class: "footer__name" }, B.name),
      socialList("social--small"),
      h("p", { class: "footer__meta" }, "© " + new Date().getFullYear() + " " + B.name + " ", h("a", { href: "#top" }, L.backToTop))
    ));
  }

  /* ---------------------------------------------------------------- build */
  [buildHero, buildMusic, buildShows, buildAbout, buildPress, buildGallery, buildContact].forEach(function (fn) {
    try { append(main, fn()); }
    catch (err) { console.error("Couldn't build a section of the page:", err); }
  });
  buildFooter();

  // Keep same-page links reliable even though sections are rendered with JavaScript.
  document.addEventListener("click", function (e) {
    var anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    var id = anchor.getAttribute("href").slice(1);
    var target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setMenu(false);
    if (history.pushState) history.pushState(null, "", "#" + id);
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });

  // Do not restore or inherit a social-section hash as the default page position.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash === "#social") {
    history.replaceState(null, "", location.pathname + location.search);
  }
  window.addEventListener("load", function () {
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  });

  var ul = document.getElementById("nav-links");
  navItems.forEach(function (n) { ul.appendChild(h("li", null, h("a", { href: "#" + n[0] }, n[1]))); });

  var toggle = document.querySelector(".nav__toggle");
  toggle.textContent = L.menu;
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? L.close : L.menu;
    document.body.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  ul.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // Highlight the section you're looking at in the menu.
  if ("IntersectionObserver" in window) {
    var links = {};
    ul.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = links[en.target.id];
        if (a && en.isIntersecting) {
          ul.querySelectorAll("[aria-current]").forEach(function (x) { x.removeAttribute("aria-current"); });
          a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navItems.forEach(function (n) { var el = document.getElementById(n[0]); if (el) io.observe(el); });
  }

  // Header gets a solid background once you scroll past the top.
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Fit the band name, then let the two ink layers slide into place.
  fitName();
  var resizeT;
  window.addEventListener("resize", function () { clearTimeout(resizeT); resizeT = setTimeout(fitName, 100); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
    fitName();
    requestAnimationFrame(function () { document.documentElement.classList.add("is-ready"); });
  });
  if (reduceMotion) document.documentElement.classList.add("is-ready");
})();
