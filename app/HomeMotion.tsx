"use client";

import { useEffect } from "react";

/** Starts the home page's animations once React owns the page: the sections first, the 3D phones (three.js) only when they get close. */
export default function HomeMotion({ base }: { base: string }) {
  // A link such as /#telecharger must stay on its section while the pictures above it load and change the page's height.
  useEffect(() => {
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const page = document.getElementById("page");
    if (!target || !page) return;
    const follow = new ResizeObserver(() => target.scrollIntoView({ behavior: "instant" }));
    const stop = () => { follow.disconnect(); clearTimeout(timer); gestures.forEach(name => removeEventListener(name, stop)); };
    const gestures = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    const timer = setTimeout(stop, 6000);
    gestures.forEach(name => addEventListener(name, stop, { passive: true }));
    follow.observe(page);
    return stop;
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset.motion) return;
    document.documentElement.dataset.motion = "on";
    const folder = base.replace(/page\.js$/, "");
    const load = (file: string) => new Promise<void>(done => {
      const script = document.createElement("script");
      script.src = folder + file;
      script.onload = script.onerror = () => done();
      document.body.append(script);
    });
    void load("page.js").then(() => load("levels.js")).then(() => load("vault.js"));
    const widgets = document.getElementById("widgets");
    if (!widgets) return;
    const near = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting || entry.boundingClientRect.top < 0)) return;
      near.disconnect();
      // Without three.js, phones.js shows the still pictures instead.
      void load("three.min.js").then(() => load("phones.js"));
    }, { rootMargin: "1800px 0px" });
    near.observe(widgets);
  }, [base]);
  return null;
}
