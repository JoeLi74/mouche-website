// Zählt Besuche über GoatCounter (docs/zugriffsmessung.md). Eigenes Skript statt count.js,
// damit nichts Fremdes geladen und nichts im Browser gespeichert wird.
(() => {
  "use strict";
  const ZIEL = "https://mouche-app.goatcounter.com/count";
  if (location.hostname !== "mouche-app.ch") return;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

  const senden = (daten) => {
    const q = new URLSearchParams(daten);
    if (navigator.webdriver) q.set("b", "153");
    q.set("rnd", Math.random().toString(36).slice(2, 7));
    try { navigator.sendBeacon(`${ZIEL}?${q}`); } catch { /* Zählen darf die Seite nie stören */ }
  };
  const ereignis = (name) => senden({ p: name, t: name, e: "true" });

  // Herkunft: Kürzel aus ?ref=… (Druckmaterial), sonst nur die Domain der verweisenden Seite
  const herkunft = () => {
    const ref = new URLSearchParams(location.search).get("ref");
    if (ref && /^[a-z0-9-]{1,30}$/.test(ref)) return ref;
    try {
      const h = new URL(document.referrer).hostname;
      return h === location.hostname ? "" : `https://${h}/`;
    } catch { return ""; }
  };

  const seite = document.querySelector('link[rel="canonical"]');
  const start = () => {
    senden({ p: seite ? new URL(seite.href).pathname : "/404", t: document.title, r: herkunft(), s: String(screen.width) });

    // Welche Abschnitte der Startseite erreicht werden (je Aufruf einmal)
    if ("IntersectionObserver" in window) {
      const beobachter = new IntersectionObserver((eintraege) => {
        for (const e of eintraege) if (e.isIntersecting) { beobachter.unobserve(e.target); ereignis(`abschnitt-${e.target.id}`); }
      }, { rootMargin: "-50% 0px -50% 0px" });
      document.querySelectorAll("main section[id]").forEach((a) => beobachter.observe(a));
    }
    // Klick auf eine Mailadresse, ohne Adresse und Betreff
    document.addEventListener("click", (e) => {
      if (e.target instanceof Element && e.target.closest('a[href^="mailto:"]')) ereignis("klick-mail");
    });
  };
  if (document.visibilityState === "visible") start();
  else document.addEventListener("visibilitychange", start, { once: true });
})();
