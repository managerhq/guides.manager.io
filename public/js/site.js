// Search box, mobile menu and "On this page" highlighting. No dependencies.
(function () {
  "use strict";

  // ----- Mobile menu -----
  document.querySelectorAll("[data-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      var target = document.getElementById(button.getAttribute("data-toggle"));
      if (target) target.hidden = !target.hidden;
    });
  });

  // ----- On this page -----
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll("#toc a"));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var headings = tocLinks.map(function (link) { return document.getElementById(decodeURIComponent(link.hash.slice(1))); }).filter(Boolean);
    var mark = function () {
      var current = headings[0];
      headings.forEach(function (heading) { if (heading.getBoundingClientRect().top < 140) current = heading; });
      tocLinks.forEach(function (link) { link.classList.toggle("active", link.hash === "#" + current.id); });
    };
    document.addEventListener("scroll", mark, { passive: true });
    mark();
  }

  // ----- Search -----
  var input = document.getElementById("search-input");
  var box = document.getElementById("search-results");
  if (!input || !box) return;

  var index = null;
  var loading = null;
  var selected = -1;
  var base = (document.querySelector('link[rel="stylesheet"][href$="style.css"]') || {}).href || "/style.css";
  base = base.replace(/style\.css.*$/, ""); // works when the site is served from a sub-folder too
  // Each language has its own index: /search.json, /de/search.json, …
  var home = (document.documentElement.getAttribute("data-home") || "/").replace(/^\//, "");
  var noResults = document.documentElement.getAttribute("data-no-results") || "No guide mentions “{query}”.";

  function load() {
    if (!loading) {
      loading = fetch(base + home + "search.json").then(function (response) { return response.json(); }).then(function (data) {
        index = data.map(function (entry) {
          return {
            entry: entry,
            title: entry.title.toLowerCase(),
            headings: entry.headings.map(function (h) { return h.text.toLowerCase(); }),
            description: entry.description.toLowerCase(),
            text: entry.text.toLowerCase(),
          };
        });
      });
    }
    return loading;
  }

  function escapeHtml(text) {
    return text.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  function snippet(entry, words) {
    var lower = entry.text.toLowerCase();
    var at = -1;
    for (var i = 0; i < words.length && at < 0; i++) at = lower.indexOf(words[i]);
    if (at < 0) return escapeHtml(entry.description);
    var start = Math.max(0, at - 60);
    var piece = (start > 0 ? "…" : "") + entry.text.slice(start, at + 110) + "…";
    var html = escapeHtml(piece);
    words.forEach(function (word) {
      html = html.replace(new RegExp("(" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark class=\"bg-amber-100 text-inherit\">$1</mark>");
    });
    return html;
  }

  function search(query) {
    var words = query.toLowerCase().split(/\s+/).filter(function (w) { return w.length > 1; });
    if (!words.length) return [];
    var results = [];
    index.forEach(function (item) {
      var score = 0;
      var heading = null;
      for (var i = 0; i < words.length; i++) {
        var word = words[i];
        var found = 0;
        if (item.title.indexOf(word) >= 0) found += item.title === word ? 60 : 30;
        for (var j = 0; j < item.headings.length; j++) {
          if (item.headings[j].indexOf(word) >= 0) { found += 12; if (!heading) heading = item.entry.headings[j]; break; }
        }
        if (item.description.indexOf(word) >= 0) found += 8;
        var count = item.text.split(word).length - 1;
        if (count) found += Math.min(count, 8);
        if (!found) return; // every word must appear somewhere
        score += found;
      }
      results.push({ entry: item.entry, score: score, heading: heading, words: words });
    });
    results.sort(function (a, b) { return b.score - a.score; });
    return results.slice(0, 8);
  }

  function render(results, query) {
    selected = -1;
    if (!query.trim()) { box.hidden = true; return; }
    if (!results.length) {
      box.innerHTML = '<p class="px-3 py-4 text-sm text-slate-500">' + escapeHtml(noResults).replace("{query}", escapeHtml(query)) + "</p>";
      box.hidden = false;
      return;
    }
    box.innerHTML = results.map(function (result) {
      var url = base + result.entry.url.replace(/^\//, "") + (result.heading ? "#" + result.heading.id : "");
      return '<a href="' + url + '" class="block rounded-md px-3 py-2 hover:bg-indigo-50 aria-selected:bg-indigo-50">' +
        '<span class="block text-xs font-semibold uppercase tracking-wide text-slate-400">' + escapeHtml(result.entry.section) + "</span>" +
        '<span class="block font-semibold text-slate-900">' + escapeHtml(result.entry.title) +
        (result.heading ? ' <span class="font-normal text-slate-500">› ' + escapeHtml(result.heading.text) + "</span>" : "") + "</span>" +
        '<span class="mt-0.5 block text-xs leading-5 text-slate-600">' + snippet(result.entry, result.words) + "</span></a>";
    }).join("");
    box.hidden = false;
  }

  function update() {
    var query = input.value;
    load().then(function () { if (input.value === query) render(search(query), query); });
  }

  input.addEventListener("focus", load);
  input.addEventListener("input", update);
  input.addEventListener("keydown", function (event) {
    var links = box.querySelectorAll("a");
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!links.length) return;
      event.preventDefault();
      selected = (selected + (event.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links.forEach(function (link, i) { link.setAttribute("aria-selected", i === selected ? "true" : "false"); });
      links[selected].scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter") {
      var target = links[selected < 0 ? 0 : selected];
      if (target) { event.preventDefault(); window.location.href = target.href; }
    } else if (event.key === "Escape") {
      box.hidden = true;
      input.blur();
    }
  });
  document.addEventListener("click", function (event) {
    if (!event.target.closest("#search")) box.hidden = true;
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      event.preventDefault();
      input.focus();
    }
  });
})();
