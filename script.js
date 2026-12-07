/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE BUILDING SYSTEMS — page builder
   ---------------------------------------------------------------------
   Reads content.js and builds the page from it. You should not need to
   edit this file: to change wording, phone numbers or systems, edit
   content.js instead.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var D = window.ZBS || {};
  var C = D.CONTACT || {};
  var T = D.TEXT || {};

  var activeFilter = "all";
  var lastFocused = null;
  var chosenSystems = [];

  /* --- tiny helpers ------------------------------------------------ */
  function el(id) { return document.getElementById(id); }

  function setText(id, value) {
    var node = el(id);
    if (node) node.textContent = value;
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function make(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  var ARROW =
    '<svg viewBox="0 0 18 12" width="16" height="11" aria-hidden="true">' +
    '<path d="M1 6h15M11 1l5 5-5 5" fill="none" stroke="currentColor" ' +
    'stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* =================================================================
     Contact details — every tel: link in the markup is a placeholder
     until this runs.
     ================================================================= */
  function fillContact() {
    var tels = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < tels.length; i++) {
      tels[i].setAttribute("href", "tel:" + C.callPhone);
    }

    setText("topbarPhone", C.displayPhone);
    setText("footerPhone", C.displayPhone);
    setText("footerCity", C.city);
    setText("footerHours", C.hours);
    setText("quoteHours", C.hours);

    var mails = [el("footerEmail"), el("quoteEmail")];
    for (var m = 0; m < mails.length; m++) {
      if (!mails[m]) continue;
      mails[m].setAttribute("href", "mailto:" + C.email);
      var value = mails[m].querySelector(".quote__line-value");
      if (value) value.textContent = C.email;
      else mails[m].textContent = C.email;
    }

    var phoneLine = el("quotePhone");
    if (phoneLine) {
      var pv = phoneLine.querySelector(".quote__line-value");
      if (pv) pv.textContent = C.displayPhone;
    }
  }

  /* =================================================================
     Hero
     ================================================================= */
  function fillHero() {
    var H = D.HERO || {};
    setText("heroEyebrow", H.eyebrow);
    setText("heroTitleA", H.titleA);
    setText("heroTitleB", H.titleB);
    setText("heroTagline", H.tagline);
    setText("heroCta1", H.ctaPrimary);
    setText("heroCta2", H.ctaSecondary);

    var facts = el("heroFacts");
    if (facts && H.facts) {
      for (var i = 0; i < H.facts.length; i++) {
        facts.appendChild(make("div", null,
          "<dt>" + esc(H.facts[i].label) + "</dt><dd>" + esc(H.facts[i].value) + "</dd>"));
      }
    }

    /* The ticker row is printed twice so the loop can be seamless. */
    var row = el("tickerRow");
    if (row && H.ticker) {
      var html = "";
      for (var pass = 0; pass < 2; pass++) {
        for (var t = 0; t < H.ticker.length; t++) {
          html += '<span class="ticker__item">' + esc(H.ticker[t]) + "</span>";
        }
      }
      row.innerHTML = html;
    }
  }

  /* =================================================================
     Systems grid
     ================================================================= */
  function catLabel(cat) {
    var list = D.SYSTEM_FILTERS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].cat === cat) return list[i].label;
    }
    return "";
  }

  function buildCard(item, index, position) {
    var card = make("article", "card reveal");
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", item.title + " — " + T.cardOpen);
    card.setAttribute("data-delay", String(position % 3));

    card.innerHTML =
      '<figure class="card__figure">' +
        '<img class="card__photo" src="' + esc(item.image) + '" alt="" loading="lazy">' +
        '<span class="card__code">' + esc(item.code) + "</span>" +
      "</figure>" +
      '<div class="card__body">' +
        '<h3 class="card__title">' + esc(item.title) + "</h3>" +
        '<p class="card__summary">' + esc(item.summary) + "</p>" +
        '<div class="card__foot">' +
          '<span class="card__more">' + esc(T.cardOpen) + ARROW + "</span>" +
          '<span class="card__cat">' + esc(catLabel(item.cat)) + "</span>" +
        "</div>" +
      "</div>";

    card.addEventListener("click", function () {
      lastFocused = card;
      openDetail(index);
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        lastFocused = card;
        openDetail(index);
      }
    });

    return card;
  }

  function renderSystems(animate) {
    var grid = el("systemsGrid");
    var count = el("systemCount");
    var list = D.SYSTEMS || [];
    if (!grid) return;

    grid.innerHTML = "";

    var visible = [];
    for (var i = 0; i < list.length; i++) {
      if (activeFilter === "all" || list[i].cat === activeFilter) visible.push(i);
    }

    if (count) {
      count.textContent = visible.length + " " +
        (visible.length === 1 ? T.systemCount : T.systemsCount);
    }

    for (var j = 0; j < visible.length; j++) {
      var card = buildCard(list[visible[j]], visible[j], j);
      grid.appendChild(card);
      if (animate) {
        (function (node, delay) {
          setTimeout(function () { node.classList.add("is-in"); }, 30 + delay * 55);
        })(card, j);
      }
    }

    if (!animate && window.ZoneSystem && window.ZoneSystem.observe) {
      window.ZoneSystem.observe();
    }
  }

  function initFilters() {
    var wrap = el("systemFilters");
    if (!wrap) return;
    var list = D.SYSTEM_FILTERS || [];

    for (var i = 0; i < list.length; i++) {
      var btn = make("button", "filter" + (list[i].cat === "all" ? " is-active" : ""),
        "<span>" + esc(list[i].label) + "</span>");
      btn.type = "button";
      btn.setAttribute("data-filter", list[i].cat);
      wrap.appendChild(btn);
    }

    var buttons = wrap.querySelectorAll(".filter");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener("click", function () {
        if (this.classList.contains("is-active")) return;
        for (var k = 0; k < buttons.length; k++) buttons[k].classList.remove("is-active");
        this.classList.add("is-active");
        activeFilter = this.getAttribute("data-filter");

        var grid = el("systemsGrid");
        var cards = grid.querySelectorAll(".card");
        for (var c = 0; c < cards.length; c++) cards[c].classList.remove("is-in");
        setTimeout(function () { renderSystems(true); }, cards.length ? 180 : 0);
      });
    }
  }

  /* =================================================================
     Detail panel
     ================================================================= */
  function listBlock(title, items, cls) {
    if (!items || !items.length) return "";
    var html = '<p class="detail__subhead">' + esc(title) + "</p>";
    if (cls === "chips") {
      html += '<div class="detail__chips">';
      for (var c = 0; c < items.length; c++) {
        html += '<span class="detail__chip">' + esc(items[c]) + "</span>";
      }
      return html + "</div>";
    }
    html += '<ul class="detail__list">';
    for (var i = 0; i < items.length; i++) html += "<li>" + esc(items[i]) + "</li>";
    return html + "</ul>";
  }

  function openDetail(index) {
    var item = (D.SYSTEMS || [])[index];
    if (!item) return;

    var panel = el("detail");
    var body = el("detailBody");

    body.innerHTML =
      '<img class="detail__photo" src="' + esc(item.image) + '" alt="">' +
      '<div class="detail__body">' +
        '<span class="detail__code">' + esc(item.code) + "</span>" +
        '<h2 class="detail__title" id="detailTitle">' + esc(item.title) + "</h2>" +
        '<p class="detail__headline">' + esc(item.headline) + "</p>" +
        '<p class="detail__text">' + esc(item.details) + "</p>" +
        listBlock(T.detailWhat, item.points) +
        listBlock(T.detailWhere, item.applications, "chips") +
        '<a class="btn btn--primary detail__cta" href="#oferta" data-pick="' + esc(item.title) + '">' +
          esc(T.detailCta) + "</a>" +
        '<p class="detail__note">' + esc(T.detailNote) + "</p>" +
      "</div>";

    /* Asking for a quote from a system carries that system into the form. */
    var cta = body.querySelector("[data-pick]");
    if (cta) {
      cta.addEventListener("click", function () {
        preselectSystem(item.title);
        closeDetail();
      });
    }

    panel.hidden = false;
    document.body.classList.add("is-locked");
    body.scrollTop = 0;

    var closeBtn = panel.querySelector(".detail__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var panel = el("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) { lastFocused.focus(); lastFocused = null; }
  }

  function initDetail() {
    var panel = el("detail");
    if (!panel) return;
    panel.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]")) closeDetail();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDetail();
    });
  }

  /* =================================================================
     Flow, access rules, environments, hub, facilities, why, process
     ================================================================= */
  function renderFlow() {
    var wrap = el("flowSteps");
    if (!wrap) return;
    var list = D.FLOW || [];
    for (var i = 0; i < list.length; i++) {
      wrap.appendChild(make("li", "flow__step",
        '<span class="flow__num">' + esc(list[i].step) + "</span>" +
        '<h3 class="flow__title">' + esc(list[i].title) + "</h3>" +
        '<p class="flow__text">' + esc(list[i].text) + "</p>"));
    }
  }

  function renderAccess() {
    var points = el("accessPoints");
    if (points) {
      var list = D.ACCESS_POINTS || [];
      for (var i = 0; i < list.length; i++) {
        points.appendChild(make("li", null, esc(list[i])));
      }
    }

    var table = el("ruleTable");
    if (table) {
      var head = "<thead><tr>";
      var cols = D.ACCESS_HEAD || [];
      for (var h = 0; h < cols.length; h++) head += "<th>" + esc(cols[h]) + "</th>";
      head += "</tr></thead><tbody>";

      var rows = D.ACCESS_RULES || [];
      for (var r = 0; r < rows.length; r++) {
        head +=
          "<tr>" +
            "<td>" + esc(rows[r].user) + "</td>" +
            "<td>" + esc(rows[r].zone) + "</td>" +
            "<td>" + esc(rows[r].time) + "</td>" +
            "<td>" + esc(rows[r].role) + "</td>" +
            '<td><span class="state state--' + esc(rows[r].state) + '">' +
              esc(rows[r].status) + "</span></td>" +
          "</tr>";
      }
      table.innerHTML = head + "</tbody>";
    }
  }

  function renderEnvironments() {
    var wrap = el("envGrid");
    if (!wrap) return;
    var list = D.ENVIRONMENTS || [];
    for (var i = 0; i < list.length; i++) {
      var node = make("div", "env reveal",
        '<span class="env__name">' + esc(list[i].name) + "</span>" +
        '<p class="env__text">' + esc(list[i].text) + "</p>");
      node.setAttribute("data-delay", String(i % 3));
      wrap.appendChild(node);
    }
  }

  function renderHub() {
    var I = D.INTEGRATION || {};
    var inputs = el("hubInputs");
    var outputs = el("hubOutputs");

    if (inputs && I.inputs) {
      for (var i = 0; i < I.inputs.length; i++) {
        inputs.appendChild(make("span", "hub__chip", esc(I.inputs[i])));
      }
    }
    if (outputs && I.outputs) {
      for (var o = 0; o < I.outputs.length; o++) {
        outputs.appendChild(make("span", "hub__chip", esc(I.outputs[o])));
      }
    }
    setText("hubNote", I.note);
  }

  function renderFacilities() {
    var wrap = el("facilityChips");
    if (!wrap) return;
    var list = D.FACILITIES || [];
    for (var i = 0; i < list.length; i++) {
      wrap.appendChild(make("span", "chip", esc(list[i])));
    }
  }

  function renderWhy() {
    var wrap = el("whyGrid");
    if (!wrap) return;
    var list = D.WHY || [];
    for (var i = 0; i < list.length; i++) {
      var node = make("article", "why reveal",
        '<span class="why__mark" aria-hidden="true"></span>' +
        '<h3 class="why__title">' + esc(list[i].title) + "</h3>" +
        '<p class="why__text">' + esc(list[i].text) + "</p>");
      node.setAttribute("data-delay", String(i % 3));
      wrap.appendChild(node);
    }
  }

  function renderProcess() {
    var wrap = el("processSteps");
    if (!wrap) return;
    var list = D.PROCESS || [];
    for (var i = 0; i < list.length; i++) {
      var num = (i + 1 < 10 ? "0" : "") + (i + 1);
      wrap.appendChild(make("li", "step",
        '<span class="step__num">' + num + "</span>" +
        '<h3 class="step__title">' + esc(list[i].title) + "</h3>" +
        '<p class="step__text">' + esc(list[i].text) + "</p>"));
    }
  }

  function renderFooter() {
    var F = D.FOOTER || {};
    setText("footerLine", F.line);
    setText("footerGroup", F.groupNote);
    setText("footerRights", "© " + new Date().getFullYear() + " " + F.group + ". " + F.rights);

    var cols = el("footerCols");
    if (cols && F.columns) {
      for (var i = 0; i < F.columns.length; i++) {
        var col = make("div", null,
          '<p class="footer__coltitle">' + esc(F.columns[i].title) + "</p>");
        for (var j = 0; j < F.columns[i].links.length; j++) {
          var link = F.columns[i].links[j];
          col.insertAdjacentHTML("beforeend",
            '<a class="footer__link" href="' + esc(link.href) + '">' + esc(link.label) + "</a>");
        }
        cols.appendChild(col);
      }
    }
  }

  /* =================================================================
     Quote form
     ================================================================= */
  function preselectSystem(name) {
    var chips = document.querySelectorAll("#quoteSystems .chip");
    for (var i = 0; i < chips.length; i++) {
      if (chips[i].getAttribute("data-value") === name && !chips[i].classList.contains("is-on")) {
        chips[i].classList.add("is-on");
        chips[i].setAttribute("aria-pressed", "true");
        chosenSystems.push(name);
      }
    }
    hideError("errSystems");
  }

  function showError(id, message, field) {
    var node = el(id);
    if (node) { node.textContent = message; node.hidden = false; }
    if (field) field.classList.add("is-bad");
  }

  function hideError(id, field) {
    var node = el(id);
    if (node) node.hidden = true;
    if (field) field.classList.remove("is-bad");
  }

  function buildForm() {
    var Q = D.QUOTE || {};
    var L = Q.labels || {};

    setText("quoteEyebrow", Q.eyebrow);
    setText("quoteTitle", Q.title);
    setText("quoteText", Q.text);
    setText("labSystems", L.systems);
    setText("hintSystems", L.systemsHint);
    setText("labName", L.name);
    setText("labPhone", L.phone);
    setText("labEmail", L.email);
    setText("labCity", L.city);
    setText("labFacility", L.facility);
    setText("labMessage", L.message);
    setText("hintMessage", L.messageHint);
    setText("btnSubmit", L.submit);
    setText("btnEmail", L.submitAlt);
    setText("formPrivacy", Q.privacy);
    setText("btnCopy", T.formCopy);
    setText("btnReset", T.formAgain);
    setText("sentTitle", Q.successTitle);

    var city = el("qCity");
    if (city) city.value = "";

    /* system chips */
    var wrap = el("quoteSystems");
    if (wrap && Q.systems) {
      for (var i = 0; i < Q.systems.length; i++) {
        var chip = make("button", "chip", esc(Q.systems[i]));
        chip.type = "button";
        chip.setAttribute("data-value", Q.systems[i]);
        chip.setAttribute("aria-pressed", "false");
        wrap.appendChild(chip);
      }
      wrap.addEventListener("click", function (event) {
        var chip = event.target.closest(".chip");
        if (!chip) return;
        var value = chip.getAttribute("data-value");
        var on = chip.classList.toggle("is-on");
        chip.setAttribute("aria-pressed", on ? "true" : "false");
        if (on) chosenSystems.push(value);
        else chosenSystems = chosenSystems.filter(function (v) { return v !== value; });
        if (chosenSystems.length) hideError("errSystems");
      });
    }

    /* facility select */
    var select = el("qFacility");
    if (select && Q.facilities) {
      select.innerHTML = '<option value="">' + esc(L.choose) + "</option>";
      for (var f = 0; f < Q.facilities.length; f++) {
        select.insertAdjacentHTML("beforeend",
          '<option value="' + esc(Q.facilities[f]) + '">' + esc(Q.facilities[f]) + "</option>");
      }
    }
  }

  function validate() {
    var Q = D.QUOTE || {};
    var E = Q.errors || {};
    var ok = true;

    var name = el("qName");
    var phone = el("qPhone");
    var email = el("qEmail");
    var facility = el("qFacility");
    var message = el("qMessage");

    hideError("errSystems");
    hideError("errName", name);
    hideError("errPhone", phone);
    hideError("errEmail", email);
    hideError("errFacility", facility);
    hideError("errMessage", message);

    if (!chosenSystems.length) { showError("errSystems", E.systems); ok = false; }

    if (!name.value.trim()) { showError("errName", E.name, name); ok = false; }

    var digits = phone.value.replace(/[^0-9]/g, "");
    if (!phone.value.trim()) { showError("errPhone", E.phone, phone); ok = false; }
    else if (digits.length < 8) { showError("errPhone", E.phoneBad, phone); ok = false; }

    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      showError("errEmail", E.emailBad, email); ok = false;
    }

    if (!facility.value) { showError("errFacility", E.facility, facility); ok = false; }

    if (message.value.trim().length < 10) { showError("errMessage", E.message, message); ok = false; }

    if (!ok) {
      var bad = document.querySelector(".form__error:not([hidden])");
      if (bad) bad.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    return ok;
  }

  function compose() {
    var city = el("qCity").value.trim();
    var email = el("qEmail").value.trim();

    var lines = [
      zgT("KËRKESË PËR OFERTË — Zone Building Systems"),
      "",
      zgT("Sistemet: ") + chosenSystems.join(", "),
      zgT("Objekti: ") + el("qFacility").value,
      zgT("Emri: ") + el("qName").value.trim(),
      zgT("Telefoni: ") + el("qPhone").value.trim()
    ];
    if (email) lines.push("E-mail: " + email);
    if (city) lines.push(zgT("Qyteti: ") + city);
    lines.push("", zgT("Përshkrimi:"), el("qMessage").value.trim());
    return lines.join("\n");
  }

  function showSent(text, channel) {
    var Q = D.QUOTE || {};
    el("quoteForm").hidden = true;
    var sent = el("quoteSent");
    sent.hidden = false;
    setText("sentBody", text);
    setText("sentText", channel === "email"
      ? zgT("Kërkesa u hap në programin tuaj të e-mail-it. Nëse nuk u hap, kopjoni tekstin dhe dërgojeni te ") + C.email + "."
      : Q.successText + C.displayPhone + ".");
    sent.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function initForm() {
    var form = el("quoteForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) return;
      var text = compose();
      window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text), "_blank");
      showSent(text, "whatsapp");
    });

    var mailBtn = el("btnEmail");
    if (mailBtn) {
      mailBtn.addEventListener("click", function () {
        if (!validate()) return;
        var text = compose();
        window.location.href = "mailto:" + C.email +
          "?subject=" + encodeURIComponent(zgT("Kërkesë për ofertë — ") + chosenSystems.join(", ")) +
          "&body=" + encodeURIComponent(text);
        showSent(text, "email");
      });
    }

    var copyBtn = el("btnCopy");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = el("sentBody").textContent;
        var done = function () {
          copyBtn.textContent = T.formCopied;
          setTimeout(function () { copyBtn.textContent = T.formCopy; }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          var area = document.createElement("textarea");
          area.value = text;
          document.body.appendChild(area);
          area.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(area);
          done();
        }
      });
    }

    var resetBtn = el("btnReset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        chosenSystems = [];
        var chips = document.querySelectorAll("#quoteSystems .chip");
        for (var i = 0; i < chips.length; i++) {
          chips[i].classList.remove("is-on");
          chips[i].setAttribute("aria-pressed", "false");
        }
        el("quoteSent").hidden = true;
        form.hidden = false;
        form.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    }
  }

  /* ================================================================= */
  document.addEventListener("DOMContentLoaded", function () {
    fillContact();
    fillHero();
    initFilters();
    renderSystems(false);
    initDetail();
    renderFlow();
    renderAccess();
    renderEnvironments();
    renderHub();
    renderFacilities();
    renderWhy();
    renderProcess();
    renderFooter();
    buildForm();
    initForm();
  });
})();
