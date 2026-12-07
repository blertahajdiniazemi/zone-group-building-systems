/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE BUILDING SYSTEMS — motion engine
   ---------------------------------------------------------------------
   Six jobs, all obeying the same rule: flow runs LEFT to RIGHT, the
   direction of entry, and nothing overshoots more than a mechanism
   would.

     1. REVEAL   — content rises and sharpens as it enters view.
     2. RAIL     — the access rail on the right edge. Sections are
                   control points; each clears as you reach it.
     3. FLOW     — the entry-to-control track draws and its nodes light
                   in sequence when the section arrives.
     4. DRAW     — integration connection lines draw themselves once.
     5. NAV      — sticky header state, scroll spy, mobile menu.
     6. DIAGRAM  — the hero access cycle's status readout, kept in step
                   with the CSS animation.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sections = [];
  var revealObserver = null;

  function el(id) { return document.getElementById(id); }

  /* ===================================================================
     1. REVEAL
     =================================================================== */
  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      var all = document.querySelectorAll(".reveal");
      for (var i = 0; i < all.length; i++) all[i].classList.add("is-in");
      return;
    }

    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });

    observeAll();
  }

  function observeAll() {
    if (!revealObserver) return;
    var items = document.querySelectorAll(".reveal:not(.is-in)");
    for (var i = 0; i < items.length; i++) revealObserver.observe(items[i]);
  }

  /* ===================================================================
     2. THE ACCESS RAIL
     One node per section. Nodes clear as you pass their control point.
     =================================================================== */
  function initRail() {
    var list = el("railNodes");
    if (!list) return;

    sections = [].slice.call(document.querySelectorAll("[data-zone]"));

    sections.forEach(function (section, index) {
      var zone = section.getAttribute("data-zone");
      var item = document.createElement("li");
      item.className = "rail__node";
      item.setAttribute("data-label", zone);

      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", "Shko te seksioni: " + zone);
      button.addEventListener("click", function () {
        section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      });

      item.appendChild(button);
      list.appendChild(item);
      section.railNode = item;
      section.railIndex = index;
    });
  }

  function updateRail() {
    var fill = el("railFill");
    var readout = el("railReadout");
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;

    if (fill) fill.style.height = (progress * 100).toFixed(1) + "%";
    if (readout) {
      var n = Math.round(progress * 100);
      readout.textContent = (n < 10 ? "0" : "") + n;
    }

    /* The current control point is the last section whose top has
       passed the middle of the viewport. */
    var line = window.pageYOffset + window.innerHeight * 0.42;
    var current = null;

    for (var i = 0; i < sections.length; i++) {
      var node = sections[i].railNode;
      if (!node) continue;
      var top = sections[i].getBoundingClientRect().top + window.pageYOffset;
      if (top <= line) { current = sections[i]; node.classList.add("is-cleared"); }
      else { node.classList.remove("is-cleared"); }
      node.classList.remove("is-current");
    }

    if (current && current.railNode) current.railNode.classList.add("is-current");
    return current;
  }

  /* ===================================================================
     3. FLOW TRACK
     =================================================================== */
  function initFlow() {
    var flow = el("flow");
    var fill = el("flowFill");
    if (!flow) return;

    var steps = flow.querySelectorAll(".flow__step");

    function light() {
      if (fill) fill.style.width = "100%";
      for (var i = 0; i < steps.length; i++) {
        (function (step, index) {
          setTimeout(function () { step.classList.add("is-lit"); },
            reduced ? 0 : 180 + index * 240);
        })(steps[i], i);
      }
    }

    if (reduced || !("IntersectionObserver" in window)) { light(); return; }

    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        light();
        watcher.disconnect();
      });
    }, { threshold: 0.3 });

    watcher.observe(flow);
  }

  /* ===================================================================
     4. CONNECTION LINES
     =================================================================== */
  function initDraw() {
    var hub = document.querySelector(".hub");
    if (!hub) return;

    if (reduced || !("IntersectionObserver" in window)) { hub.classList.add("is-drawn"); return; }

    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        hub.classList.add("is-drawn");
        watcher.disconnect();
      });
    }, { threshold: 0.25 });

    watcher.observe(hub);
  }

  /* ===================================================================
     5. NAVIGATION
     =================================================================== */
  function initNav() {
    var burger = el("burger");
    var mobilenav = el("mobilenav");

    if (burger && mobilenav) {
      burger.addEventListener("click", function () {
        var open = burger.getAttribute("aria-expanded") === "true";
        burger.setAttribute("aria-expanded", open ? "false" : "true");
        burger.setAttribute("aria-label", open ? "Hap menynë" : "Mbyll menynë");
        mobilenav.hidden = open;
      });

      mobilenav.addEventListener("click", function (event) {
        if (event.target.tagName !== "A") return;
        burger.setAttribute("aria-expanded", "false");
        mobilenav.hidden = true;
      });
    }
  }

  function updateNav(current) {
    var topbar = el("topbar");
    if (topbar) topbar.classList.toggle("is-stuck", window.pageYOffset > 12);

    if (!current) return;
    var id = current.getAttribute("id");
    var links = document.querySelectorAll(".mainnav a");
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle("is-active",
        links[i].getAttribute("href") === "#" + id);
    }
  }

  /* ===================================================================
     6. HERO DIAGRAM READOUT
     The CSS cycle is 14s. These windows match the two authorisations
     inside it, so the chip reads what the diagram is doing.
     =================================================================== */
  function initDiagram() {
    var chip = el("diagState");
    if (!chip) return;

    var text = chip.querySelector(".chip__text");
    var T = (window.ZBS && window.ZBS.TEXT) || {};
    var pending = T.statusPending || "Pritje";
    var approved = T.statusApproved || "E autorizuar";

    if (reduced) {
      chip.classList.add("is-ok");
      if (text) text.textContent = approved;
      return;
    }

    var start = performance.now();
    var state = null;

    (function step(now) {
      var t = (now - start) % 14000;
      var ok = (t >= 1960 && t < 7560) || (t >= 8960 && t < 13720);
      if (ok !== state) {
        state = ok;
        chip.classList.toggle("is-ok", ok);
        if (text) text.textContent = ok ? approved : pending;
      }
      requestAnimationFrame(step);
    })(start);
  }

  /* ===================================================================
     Scroll loop — one listener, everything reads from it
     =================================================================== */
  function initScroll() {
    var queued = false;

    function run() {
      queued = false;
      updateNav(updateRail());
    }

    window.addEventListener("scroll", function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(run);
    }, { passive: true });

    window.addEventListener("resize", run, { passive: true });
    run();
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initRail();
    initFlow();
    initDraw();
    initNav();
    initDiagram();
    initScroll();
  });

  /* Lets script.js re-register cards after a filter change. */
  window.ZoneSystem = { observe: observeAll };
})();
