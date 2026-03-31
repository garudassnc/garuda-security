import { useEffect } from "react";

/**
 * Attaches an IntersectionObserver to all .reveal and .reveal-scale elements.
 * Adds `.visible` class when they enter the viewport — triggering CSS transitions
 * defined in globals.css. Unchanged from original implementation.
 */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-scale");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
