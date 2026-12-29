"use client";
import { useEffect } from "react";

export default function BlogNav() {
  useEffect(() => {
    const root = document.getElementById("btop");
    if (!root) return;
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
    const nav = root.querySelector("nav.btoc") as HTMLElement | null;
    const button = nav?.querySelector("button") as HTMLButtonElement | null;
    const ol = nav?.querySelector("ol") as HTMLOListElement | null;
    if (!nav || !button || !ol) return;
    const links = Array.from(ol.querySelectorAll("a")) as HTMLAnchorElement[];
    const targets = links
      .map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))))
      .filter((el): el is HTMLElement => Boolean(el));
    nav.setAttribute("data-js", "");
    const setBar = () => {
      const headers = Array.from(document.querySelectorAll("header.site-header,[data-site-header]")) as HTMLElement[];
      let bottom = 0;
      for (const header of headers) {
        const r = header.getBoundingClientRect();
        if (r.top <= 25 && r.bottom > 0 && r.bottom < 220) bottom = Math.max(bottom, r.bottom);
      }
      root.style.setProperty("--bar", Math.ceil(bottom || 76) + 8 + "px");
    };
    const labelFor = (link: HTMLAnchorElement) => link.textContent?.trim() || "Contents";
    const update = () => {
      setBar();
      const bar = parseFloat(getComputedStyle(root).getPropertyValue("--bar")) || 84;
      let active = 0;
      targets.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= bar + (window.innerWidth <= 880 ? 120 : 70)) active = i;
      });
      const current = links[active];
      if (current && current.getAttribute("aria-current") !== "location") {
        links.forEach((l) => l.removeAttribute("aria-current"));
        current.setAttribute("aria-current", "location");
        if (button.getAttribute("aria-expanded") !== "true") button.textContent = "Contents · " + labelFor(current);
      }
    };
    const toggle = () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", open ? "false" : "true");
      if (open) {
        const cur = links.find((l) => l.getAttribute("aria-current") === "location");
        button.textContent = cur ? "Contents · " + labelFor(cur) : "Contents";
      }
    };
    const close = () => button.setAttribute("aria-expanded", "false");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        button.setAttribute("aria-expanded", "false");
        button.focus();
      }
    };
    links.forEach((link) => link.addEventListener("click", close));
    button.addEventListener("click", toggle);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      button.removeEventListener("click", toggle);
      links.forEach((link) => link.removeEventListener("click", close));
    };
  }, []);
  return null;
}
