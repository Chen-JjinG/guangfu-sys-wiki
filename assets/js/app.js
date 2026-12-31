(function () {
  var doc = document;

  doc.querySelectorAll(".sidebar-title").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.closest(".sidebar-group");
      if (group) group.classList.toggle("open");
    });
  });

  var hamburger = doc.querySelector(".hamburger");
  var mask = doc.querySelector(".sidebar-mask");
  function closeNav() { doc.body.classList.remove("nav-open"); }
  function openNav() { doc.body.classList.add("nav-open"); }
  if (hamburger) hamburger.addEventListener("click", function () {
    doc.body.classList.toggle("nav-open");
  });
  if (mask) mask.addEventListener("click", closeNav);
  doc.querySelectorAll(".sidebar a").forEach(function (a) {
    a.addEventListener("click", closeNav);
  });

  var tocLinks = [].slice.call(doc.querySelectorAll(".toc a"));
  var heads = tocLinks.map(function (a) {
    var id = decodeURIComponent((a.getAttribute("href") || "").replace(/^#/, ""));
    return doc.getElementById(id);
  });
  function syncToc() {
    var y = window.scrollY + 90;
    var current = 0;
    heads.forEach(function (el, i) {
      if (el && el.offsetTop <= y) current = i;
    });
    tocLinks.forEach(function (a, i) {
      a.classList.toggle("active", i === current);
    });
  }
  if (tocLinks.length) {
    window.addEventListener("scroll", syncToc, { passive: true });
    syncToc();
  }

  var maskSearch = doc.querySelector(".search-mask");
  var input = doc.querySelector(".search-input");
  var results = doc.querySelector(".search-results");
  var openers = doc.querySelectorAll("[data-open-search]");

  function openSearch() {
    if (!maskSearch) return;
    maskSearch.classList.add("open");
    if (input) {
      input.value = "";
      renderSearch("");
      setTimeout(function () { input.focus(); }, 20);
    }
  }
  function closeSearch() {
    if (maskSearch) maskSearch.classList.remove("open");
  }
  openers.forEach(function (el) { el.addEventListener("click", openSearch); });
  if (maskSearch) {
    maskSearch.addEventListener("click", function (e) {
      if (e.target === maskSearch) closeSearch();
    });
  }
  doc.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (maskSearch && maskSearch.classList.contains("open")) closeSearch();
      else openSearch();
    }
    if (e.key === "Escape") {
      closeSearch();
      closeNav();
    }
  });

  function relAsset(name) {
    var script = doc.querySelector('script[src*="assets/js/app.js"]');
    var src = script ? script.getAttribute("src") : "../assets/js/app.js";
    return src.replace(/app\.js$/, name);
  }

  function snippet(text, q) {
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return text.slice(0, 80);
    var s = Math.max(0, i - 24);
    var e = Math.min(text.length, i + q.length + 36);
    var cut = (s > 0 ? "…" : "") + text.slice(s, e) + (e < text.length ? "…" : "");
    var re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
    return cut.replace(re, function (m) { return "<mark>" + m + "</mark>"; });
  }

  function renderSearch(q) {
    if (!results) return;
    q = (q || "").trim();
    var index = window.SEARCH_INDEX || [];
    if (!q) {
      results.innerHTML = '<div class="search-hint">输入关键词，例如「派工」「电表」「勘察」。</div>';
      return;
    }
    var hits = [];
    for (var i = 0; i < index.length; i++) {
      var item = index[i];
      var hay = (item.title + " " + item.text).toLowerCase();
      if (hay.indexOf(q.toLowerCase()) !== -1) hits.push(item);
      if (hits.length >= 20) break;
    }
    if (!hits.length) {
      results.innerHTML = '<div class="search-empty">没有找到结果</div>';
      return;
    }
    var root = doc.documentElement.getAttribute("data-root") || "";
    results.innerHTML = hits.map(function (item) {
      return '<a href="' + root + item.url + '"><div class="s-title">' + item.title +
        '</div><div class="s-snippet">' + snippet(item.text, q) + "</div></a>";
    }).join("");
  }

  if (input) {
    input.addEventListener("input", function () { renderSearch(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = results && results.querySelector("a");
        if (first) location.href = first.getAttribute("href");
      }
    });
  }

  // 操作截图保留原始分辨率，点击可放大查看字段和表格。
  var shots = Array.from(doc.querySelectorAll(".content img.shot"));
  if (shots.length && typeof HTMLDialogElement !== "undefined") {
    var viewer = doc.createElement("dialog");
    viewer.className = "shot-viewer";
    viewer.setAttribute("aria-label", "操作截图大图");
    var bar = doc.createElement("div");
    bar.className = "shot-viewer-bar";
    var title = doc.createElement("span");
    var original = doc.createElement("a");
    original.textContent = "查看原图";
    original.target = "_blank";
    original.rel = "noopener";
    var close = doc.createElement("button");
    close.type = "button";
    close.textContent = "关闭（Esc）";
    var large = doc.createElement("img");
    bar.append(title, original, close);
    viewer.append(bar, large);
    doc.body.appendChild(viewer);

    var previous = null;
    close.addEventListener("click", function () { viewer.close(); });
    viewer.addEventListener("click", function (e) {
      if (e.target === viewer) viewer.close();
    });
    viewer.addEventListener("close", function () {
      large.removeAttribute("src");
      if (previous) previous.focus();
    });

    shots.forEach(function (img) {
      var figure = doc.createElement("figure");
      figure.className = "doc-shot";
      var button = doc.createElement("button");
      button.type = "button";
      button.className = "shot-button";
      var description = img.alt || "操作截图";
      button.setAttribute("aria-label", "放大截图：" + description);
      var caption = doc.createElement("figcaption");
      caption.textContent = description + " · 点击放大";
      img.loading = "lazy";
      img.decoding = "async";
      function size() {
        if (img.naturalHeight > img.naturalWidth * 1.15) {
          figure.classList.add("doc-shot-mobile");
        }
      }
      if (img.complete) size();
      img.addEventListener("load", size);
      var parent = img.parentNode;
      if (parent.tagName === "P" && parent.childNodes.length === 1) {
        parent.replaceWith(figure);
      } else {
        parent.insertBefore(figure, img);
      }
      button.appendChild(img);
      figure.append(button, caption);
      button.addEventListener("click", function () {
        previous = button;
        large.src = img.currentSrc || img.src;
        large.alt = description;
        original.href = large.src;
        title.textContent = description;
        viewer.showModal();
        close.focus();
      });
    });
  }

  var indexScript = doc.createElement("script");
  indexScript.src = relAsset("search-index.js");
  indexScript.onload = function () { if (input && maskSearch && maskSearch.classList.contains("open")) renderSearch(input.value); };
  doc.body.appendChild(indexScript);
})();
