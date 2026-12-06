"use client";

import { useEffect } from "react";

/**
 * Client-side behaviours for the portfolio homepage, ported from the
 * approved design: persisted theme toggle, sticky-header border,
 * back-to-top, reveal-on-scroll, animated stat counters, FAQ accordion
 * and active-nav highlighting. Renders nothing itself; it wires up the
 * server-rendered markup by id/class, exactly like the design's script.
 */
export default function PortfolioEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(
      target: Window,
      type: K,
      handler: (ev: WindowEventMap[K]) => void,
      options?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };

    /* ----- theme toggle (persisted) ----- */
    const btn = document.getElementById("themeBtn");
    const icon = document.getElementById("themeIcon");
    const label = document.getElementById("themeLabel");
    const syncThemeUI = () => {
      const dark = root.getAttribute("data-theme") === "dark";
      if (icon)
        icon.className = dark ? "fa-solid fa-sun" : "fa-solid fa-moon";
      if (label) label.textContent = dark ? "Light" : "Dark";
    };
    syncThemeUI();
    const onThemeClick = () => {
      const next =
        root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("darkcypher-theme", next);
      } catch {
        /* storage unavailable — theme still applies for this page view */
      }
      syncThemeUI();
    };
    btn?.addEventListener("click", onThemeClick);
    cleanups.push(() => btn?.removeEventListener("click", onThemeClick));

    /* ----- header border + back to top ----- */
    const bar = document.getElementById("topbar");
    const toTop = document.getElementById("toTop");
    on(
      window,
      "scroll",
      () => {
        bar?.classList.toggle("scrolled", (window.scrollY || 0) > 8);
      },
      { passive: true },
    );
    const onToTop = () =>
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    toTop?.addEventListener("click", onToTop);
    cleanups.push(() => toTop?.removeEventListener("click", onToTop));

    /* ----- reveal on scroll (scroll-position check, as in the design) ----- */
    let items = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    const revealCheck = () => {
      const limit = window.innerHeight * 0.94;
      items = items.filter((el) => {
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add("in");
          return false;
        }
        return true;
      });
    };
    if (reduced) {
      items.forEach((el) => el.classList.add("in"));
      items = [];
    } else {
      let ticking = false;
      on(
        window,
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(() => {
              revealCheck();
              ticking = false;
            });
          }
        },
        { passive: true },
      );
      on(window, "resize", revealCheck);
      revealCheck();
      const t = setTimeout(revealCheck, 350);
      cleanups.push(() => clearTimeout(t));
    }

    /* ----- animated counters ----- */
    const counters =
      document.querySelectorAll<HTMLElement>("[data-count]");
    const countUp = (el: HTMLElement) => {
      const target = parseInt(el.getAttribute("data-count") || "0", 10) || 0;
      if (reduced) {
        el.textContent = String(target);
        return;
      }
      let start: number | null = null;
      const step = (ts: number) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / 1200, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const statsEl = document.getElementById("stats");
    let sio: IntersectionObserver | null = null;
    if (statsEl && "IntersectionObserver" in window && !reduced) {
      // Values in the HTML are already the true numbers; the count-up only
      // replays them from zero at the moment the strip scrolls into view,
      // so the strip never sits on 0 if the animation hasn't run.
      let counted = false;
      sio = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting && !counted) {
              counted = true;
              counters.forEach((el) => {
                const target =
                  parseInt(el.getAttribute("data-count") || "0", 10) || 0;
                el.textContent = "0";
                countUp(el);
                setTimeout(() => {
                  el.textContent = String(target);
                }, 1100);
              });
              sio?.disconnect();
            }
          });
        },
        { threshold: 0.15 },
      );
      sio.observe(statsEl);
    }
    cleanups.push(() => sio?.disconnect());

    /* ----- FAQ accordion ----- */
    const qas = document.querySelectorAll<HTMLElement>(".qa");
    const qaHandlers: Array<{
      head: HTMLElement;
      fn: () => void;
    }> = [];
    qas.forEach((qa) => {
      const head = qa.querySelector<HTMLElement>(".qa-head");
      if (!head) return;
      const fn = () => {
        const isOpen = qa.classList.contains("open");
        qas.forEach((o) => {
          o.classList.remove("open");
          o
            .querySelector(".qa-head")
            ?.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          qa.classList.add("open");
          head.setAttribute("aria-expanded", "true");
        }
      };
      head.addEventListener("click", fn);
      qaHandlers.push({ head, fn });
    });
    cleanups.push(() =>
      qaHandlers.forEach(({ head, fn }) =>
        head.removeEventListener("click", fn),
      ),
    );

    /* ----- active section highlighting ----- */
    const navLinks = document.querySelectorAll("nav.main a[data-nav]");
    const sections = ["adith", "about", "projects", "skills", "questions", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    let nio: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      nio = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              navLinks.forEach((a) => {
                a.classList.toggle(
                  "active",
                  a.getAttribute("data-nav") === e.target.id,
                );
              });
            }
          });
        },
        { rootMargin: "-38% 0px -55% 0px" },
      );
      sections.forEach((s) => nio?.observe(s));
    }
    cleanups.push(() => nio?.disconnect());

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
