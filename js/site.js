/* =========================================================================
   中央研究院 百年院慶（2028）示意站 — 共用腳本
   - 動態產生頁首 / 頁尾（靜態站免模板引擎）
   - 首頁倒數計時（目標：2028-06-09 00:00 GMT+8）
   - 捲動揭示、頁首固定、捲動進度、行動選單
   - 若 CDN 載入了 Lenis / GSAP / Swiper 則自動接上
   ========================================================================= */
(function () {
  "use strict";

  /* ---------- 網站設定 ---------- */
  var NAV = [
    { href: "index.html",         label: "首頁" },
    { href: "events.html",        label: "系列活動" },
    { href: "chronicle.html",     label: "百年大事記" },
    { href: "contributions.html", label: "百大貢獻" },
    { href: "centennial.html",    label: "百年中研" },
    { href: "campus.html",        label: "百年院區" },
    { href: "links.html",         label: "相關連結" },
    { href: "gifts.html",         label: "百年禮品" }
  ];
  var TARGET = new Date("2028-06-09T00:00:00+08:00");

  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (page === "") page = "index.html";

  // 交給腳本自行處理捲動位置，避免瀏覽器還原捲動與平滑捲動打架
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) window.scrollTo(0, 0);

  /* ---------- 頁首 ---------- */
  function buildHeader() {
    var links = NAV.map(function (n) {
      var cur = n.href.toLowerCase() === page ? ' aria-current="page"' : "";
      return '<a href="' + n.href + '"' + cur + ">" + n.label + "</a>";
    }).join("");

    var el = document.createElement("header");
    el.className = "site-header";
    el.innerHTML =
      '<a class="brand" href="index.html">' +
        "<b>中央研究院</b><span>1928 – 2028</span>" +
        '<span class="demo-badge">示意站</span>' +
      "</a>" +
      '<button class="nav-toggle" aria-label="開啟選單" aria-expanded="false">' +
        "<span></span><span></span><span></span>" +
      "</button>" +
      '<nav class="nav">' + links + "</nav>";
    document.body.prepend(el);

    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.prepend(bar);

    var toggle = el.querySelector(".nav-toggle");
    var nav = el.querySelector(".nav");
    function setNav(open) {
      nav.classList.toggle("is-open", open);
      toggle.classList.toggle("is-open", open);        // 漢堡圖示切換成 ✕
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
    }
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setNav(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setNav(false);       // 點連結後關閉
    });
    document.addEventListener("click", function (e) {    // 點選單以外的地方關閉
      if (nav.classList.contains("is-open") && !el.contains(e.target)) setNav(false);
    });
    document.addEventListener("keydown", function (e) {  // Esc 關閉
      if (e.key === "Escape") setNav(false);
    });
    window.matchMedia("(min-width: 1041px)").addEventListener("change", function (m) {
      if (m.matches) setNav(false);                      // 拉寬到桌機版時強制收合
    });

    var solidFrom = document.querySelector(".hero, .page-hero") ? 80 : 10;
    var ticking = false, lastSolid = null;
    function update() {
      ticking = false;
      var h = document.documentElement;
      var solid = window.scrollY > solidFrom;
      if (solid !== lastSolid) { el.classList.toggle("is-solid", solid); lastSolid = solid; }
      var p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      // 用 transform: scaleX 更新進度條（合成層，不觸發 layout）
      bar.style.transform = "scaleX(" + Math.min(1, Math.max(0, p)).toFixed(4) + ")";
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  /* ---------- 頁尾 ---------- */
  function buildFooter() {
    var col = NAV.slice(1).map(function (n) {
      return '<li><a href="' + n.href + '">' + n.label + "</a></li>";
    });
    var half = Math.ceil(col.length / 2);

    var el = document.createElement("footer");
    el.className = "site-footer";
    el.innerHTML =
      '<div class="wrap">' +
        '<div class="f-brand">' +
          "<b>中央研究院 100</b>" +
          "<p>1928 年創立於南京，2028 年迎接創院百年。本站為院慶網站版面與內容架構之示意，非官方網站。</p>" +
        "</div>" +
        "<div><h4>網站導覽</h4><ul>" + col.slice(0, half).join("") + "</ul></div>" +
        "<div><h4>&nbsp;</h4><ul>" + col.slice(half).join("") + "</ul></div>" +
        "<div><h4>本院連結</h4><ul>" +
          '<li><a href="https://www.sinica.edu.tw" target="_blank" rel="noopener">中央研究院官網</a></li>' +
          '<li><a href="https://www.sinica.edu.tw" target="_blank" rel="noopener">院區交通與參訪</a></li>' +
          '<li><a href="https://www.sinica.edu.tw" target="_blank" rel="noopener">新聞與公告</a></li>' +
          '<li><a href="mailto:centennial@example.sinica.edu.tw">院慶籌備小組信箱</a></li>' +
        "</ul></div>" +
        '<div class="f-bottom">' +
          "<span>© 2026 中央研究院院慶籌備工作小組（示意）。內容與圖片僅供技術展示。</span>" +
          "<span>11529 臺北市南港區研究院路二段 128 號</span>" +
        "</div>" +
      "</div>";
    document.body.appendChild(el);
  }

  /* ---------- 倒數計時 ---------- */
  function initCountdown() {
    var root = document.querySelector("[data-countdown]");
    if (!root) return;
    var units = [
      ["days", "天"], ["hours", "時"], ["mins", "分"], ["secs", "秒"]
    ];
    root.innerHTML = units.map(function (u) {
      return '<div class="countdown__unit">' +
        '<div class="countdown__num" data-u="' + u[0] + '">--</div>' +
        '<span class="countdown__label">' + u[1] + "</span></div>";
    }).join("");

    var out = {};
    units.forEach(function (u) { out[u[0]] = root.querySelector('[data-u="' + u[0] + '"]'); });

    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function tick() {
      var diff = TARGET - new Date();
      if (diff <= 0) {
        root.innerHTML = '<div class="countdown__unit" style="min-width:auto;padding:16px 28px">' +
          '<div class="countdown__num" style="font-size:1.6rem">百年院慶．正式啟動</div></div>';
        clearInterval(timer);
        return;
      }
      var s = Math.floor(diff / 1000);
      out.days.textContent  = Math.floor(s / 86400);
      out.hours.textContent = pad(Math.floor(s % 86400 / 3600));
      out.mins.textContent  = pad(Math.floor(s % 3600 / 60));
      out.secs.textContent  = pad(s % 60);
    }
    tick();
    var timer = setInterval(tick, 1000);
  }

  /* ---------- 捲動揭示 ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.style.transitionDelay = (en.target.dataset.delay || 0) + "ms";
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Lenis + GSAP（選用，若 CDN 有載入） ---------- */
  function ytToggle(on) {
    var p = window.__heroYTPlayer;
    if (p && typeof p.pauseVideo === "function") { on ? p.playVideo() : p.pauseVideo(); }
  }

  function initMotion() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var hasGsap = !!(window.gsap && window.ScrollTrigger);
    if (hasGsap) window.gsap.registerPlugin(window.ScrollTrigger);

    var lenis = null;
    if (window.Lenis && !reduce) {
      lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
      if (hasGsap) {
        // 單一 rAF 迴圈：用 GSAP ticker 驅動 Lenis，兩者才會同步（否則 scrub 會頓）
        lenis.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }

    if (hasGsap && !reduce) {
      // 首頁英雄區文字視差（scrub 給數字，帶平滑緩衝，不要用 true）
      var heroText = document.querySelector(".hero .wrap");
      if (heroText) {
        window.gsap.to(heroText, {
          yPercent: 18, opacity: 0.35, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.3 }
        });
      }
      // 捲過 hero 後，收起背景影片，別讓 YouTube iframe 一直佔合成圖層
      var yt = document.querySelector(".hero__yt");
      if (yt) {
        window.ScrollTrigger.create({
          trigger: ".hero", start: "bottom top",
          onEnter: function () { yt.style.visibility = "hidden"; ytToggle(false); },
          onLeaveBack: function () { yt.style.visibility = ""; ytToggle(true); }
        });
      }
      // 圖片區塊輕微上浮：一次性進場即可，不用 scrub（scrub 每幀重算 layout）
      window.gsap.utils.toArray(".figure, .card-grid").forEach(function (t) {
        window.gsap.from(t, {
          y: 40, duration: 0.6, ease: "power2.out",
          scrollTrigger: { trigger: t, start: "top 88%", toggleActions: "play none none none" }
        });
      });
    }
  }

  /* ---------- Swiper（選用） ---------- */
  function initSwiper() {
    if (!window.Swiper) return;
    document.querySelectorAll(".gallery .swiper").forEach(function (node) {
      new window.Swiper(node, {
        slidesPerView: "auto",
        spaceBetween: 24,
        grabCursor: true,
        pagination: { el: node.querySelector(".swiper-pagination"), clickable: true },
        navigation: {
          nextEl: node.parentElement.querySelector(".swiper-button-next"),
          prevEl: node.parentElement.querySelector(".swiper-button-prev")
        },
        breakpoints: { 768: { spaceBetween: 32 } }
      });
    });
  }

  /* ---------- 啟動 ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildHeader();
    buildFooter();
    initCountdown();
    initReveal();
    initSwiper();
    initMotion();
  });
})();
