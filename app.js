/* JustePrix — site web statique. Aucun prix n'est inventé. */
(function () {
  "use strict";
  var DATA = window.JP_DATA;
  var I18N = window.JP_I18N;
  var lang = "fr";

  /* ---------- utilitaires ---------- */
  function t(key) { return I18N[lang][key]; }
  function norm(s) {
    return (s || "").toString().toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  }
  function fmt(n) {
    return new Intl.NumberFormat("fr-FR").format(Math.round(n)) + " FC";
  }
  function fmtUsd(n) {
    return "$" + new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(n);
  }
  function isOld(dateStr) {
    var d = new Date(dateStr);
    if (isNaN(d)) return true;
    return (Date.now() - d.getTime()) / 86400000 > 30;
  }
  function median(a, b, c) { return b; }

  /* ---------- contributions (navigateur local uniquement) ---------- */
  var CONTRIB_KEY = "justeprix_contributions_v1";
  function getContribs() {
    try { return JSON.parse(localStorage.getItem(CONTRIB_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveContribs(list) {
    try { localStorage.setItem(CONTRIB_KEY, JSON.stringify(list)); } catch (e) {}
  }

  /* ---------- recherche ---------- */
  function unitOf(k) { return DATA.units[k] || { label: k, base: null, factor: null }; }

  function allEntries(place) {
    var contribs = getContribs().map(function (c) {
      return { name: c.name, unit: c.unit, min: c.price, median: c.price, max: c.price,
               place: c.place, date: c.date, source: "Contribution d'un visiteur", contribution: true };
    });
    return DATA.examples.concat(contribs);
  }

  function matchEntries(query, place) {
    var q = norm(query);
    return allEntries(place).filter(function (e) {
      if (place && e.place && norm(e.place) !== norm(place)) return false;
      var n = norm(e.name);
      return n.indexOf(q) !== -1 || q.indexOf(n) !== -1;
    });
  }

  /* Prix par unité demandée ; null = unité non convertible. */
  function priceFor(entry, unitKey, qty) {
    var want = unitOf(unitKey);
    var have = unitOf(entry.unit);
    if (want.base === null || have.base === null || want.base !== have.base) {
      return null; /* pas d'équivalence officielle — on n'invente jamais de facteur */
    }
    return {
      min: entry.min / have.factor * want.factor * qty,
      median: entry.median / have.factor * want.factor * qty,
      max: entry.max / have.factor * want.factor * qty
    };
  }

  function statusOf(entry) {
    if (entry.example) return { label: t("example"), cls: "badge-example" };
    if (entry.contribution) return { label: t("contribution"), cls: "badge-contrib" };
    if (entry.min !== entry.max) return { label: t("estimate"), cls: "badge-estimate" };
    return { label: t("found"), cls: "badge-found" };
  }

  function renderResult(query, unitKey, qty, place) {
    var box = document.getElementById("result");
    var entries = matchEntries(query, place);
    if (!entries.length) {
      box.innerHTML = '<div class="card unavailable"><strong>' + t("unavailable") + '</strong><br>' +
        escapeHtml(query) + " — " + t("source") + " : —</div>";
      return null;
    }
    var html = "";
    entries.forEach(function (e) {
      var st = statusOf(e);
      var p = priceFor(e, unitKey, qty);
      var badges = '<span class="badge ' + st.cls + '">' + st.label + '</span>';
      if (isOld(e.date)) badges += ' <span class="badge badge-old">' + t("old") + " (30 j+)</span>";
      if (p) {
        var usd = "";
        if (DATA.usdRate.value && DATA.usdRate.date) {
          usd = '<div class="usd">≈ ' + fmtUsd(p.median / DATA.usdRate.value) +
                ' <small>(' + t("rateOf") + " " + DATA.usdRate.date + ")</small></div>";
        } else {
          usd = '<div class="usd muted">' + t("rateMissing") + "</div>";
        }
        html += '<div class="card result" data-median="' + p.median + '">' +
          "<h3>" + escapeHtml(e.name) + "</h3>" + badges +
          '<table class="prices"><tr><th>' + t("min") + "</th><th>" + t("median") +
          "</th><th>" + t("max") + "</th></tr><tr><td>" + fmt(p.min) + "</td><td>" +
          fmt(p.median) + "</td><td>" + fmt(p.max) + "</td></tr></table>" +
          usd +
          '<div class="src">' + t("source") + " : " + escapeHtml(e.source) +
          " · " + escapeHtml(e.place) + " · " + escapeHtml(e.date) + "</div>" +
          '<button class="btn add-list" data-name="' + escapeHtml(e.name) +
          '" data-price="' + p.median + '">' + t("addToList") + "</button></div>";
      } else {
        var haveLbl = unitOf(e.unit).label, wantLbl = unitOf(unitKey).label;
        html += '<div class="card result"><h3>' + escapeHtml(e.name) + "</h3>" + badges +
          '<div class="prices">' + fmt(e.median) + " / " + escapeHtml(haveLbl) + "</div>" +
          '<div class="warn">' + escapeHtml(wantLbl) + " : " + t("noUnitEq") + "</div>" +
          '<div class="src">' + t("source") + " : " + escapeHtml(e.source) +
          " · " + escapeHtml(e.place) + " · " + escapeHtml(e.date) + "</div></div>";
      }
    });
    box.innerHTML = html;
    return entries;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- liste de courses ---------- */
  var LIST_KEY = "justeprix_list_v1";
  function getList() {
    try { return JSON.parse(localStorage.getItem(LIST_KEY)) || []; } catch (e) { return []; }
  }
  function saveList(l) {
    try { localStorage.setItem(LIST_KEY, JSON.stringify(l)); } catch (e) {}
  }
  function renderList() {
    var box = document.getElementById("list-items");
    var list = getList();
    if (!list.length) { box.innerHTML = "<p class=\"muted\">" + t("emptyList") + "</p>"; return; }
    var total = 0, html = "<table class=\"prices\"><tr><th>Article</th><th>Prix</th><th></th></tr>";
    list.forEach(function (it, i) {
      total += it.price;
      html += "<tr><td>" + escapeHtml(it.name) + "</td><td>" + fmt(it.price) +
        "</td><td><button class=\"btn tiny\" data-del=\"" + i + "\">" + t("remove") + "</button></td></tr>";
    });
    html += "</table><p><strong>" + t("total") + " : " + fmt(total) + "</strong></p>";
    box.innerHTML = html;
  }

  /* ---------- i18n ---------- */
  function applyLang() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-ph"));
    });
    document.documentElement.lang = lang === "fr" ? "fr" : "ln";
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var unitSel = document.getElementById("unit");
    Object.keys(DATA.units).forEach(function (k) {
      var o = document.createElement("option");
      o.value = k; o.textContent = DATA.units[k].label;
      unitSel.appendChild(o);
    });
    var placeSel = document.getElementById("place");
    DATA.places.forEach(function (p) {
      var o = document.createElement("option");
      o.value = p; o.textContent = p;
      placeSel.appendChild(o);
    });

    applyLang();
    renderList();

    document.getElementById("lang-toggle").addEventListener("click", function () {
      lang = lang === "fr" ? "ln" : "fr";
      this.textContent = t("lang");
      applyLang(); renderList();
    });

    document.getElementById("search-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = document.getElementById("article").value;
      if (!q) return;
      renderResult(q, unitSel.value, parseFloat(document.getElementById("qty").value) || 1,
                   placeSel.value);
    });

    document.getElementById("result").addEventListener("click", function (ev) {
      var b = ev.target.closest(".add-list");
      if (!b) return;
      var list = getList();
      list.push({ name: b.getAttribute("data-name"), price: parseFloat(b.getAttribute("data-price")) });
      saveList(list); renderList();
    });

    document.getElementById("list-items").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-del]");
      if (!b) return;
      var list = getList();
      list.splice(parseInt(b.getAttribute("data-del"), 10), 1);
      saveList(list); renderList();
    });

    document.getElementById("contrib-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = document.getElementById("c-article").value.trim();
      var price = parseFloat(document.getElementById("c-price").value);
      if (!name || !(price > 0)) return;
      var list = getContribs();
      list.push({ name: name, price: price, unit: unitSel.value, place: placeSel.value,
                  date: new Date().toISOString().slice(0, 10) });
      saveContribs(list);
      this.reset();
      renderResult(document.getElementById("article").value || name, unitSel.value, 1, placeSel.value);
    });
  });
})();
