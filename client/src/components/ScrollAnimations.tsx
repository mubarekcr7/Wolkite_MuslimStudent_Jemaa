import { useEffect } from "react";

const REVEAL_SELECTOR = "main section, main article, footer.site-footer, footer.inner-footer";

export default function ScrollAnimations() {
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;

    let observer: IntersectionObserver | null = null;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let previousScrollY = window.scrollY;
    let scrollDirection: "up" | "down" = "down";
    const updateScrollDirection = () => {
      const nextScrollY = window.scrollY;
      if (nextScrollY !== previousScrollY) scrollDirection = nextScrollY < previousScrollY ? "up" : "down";
      previousScrollY = nextScrollY;
    };
    window.addEventListener("scroll", updateScrollDirection, { passive: true });

    const reveal = (element: HTMLElement) => {
      if (element.dataset.scrollRevealBound) return;
      element.dataset.scrollRevealBound = "true";
      element.classList.add("scroll-reveal");
      const index = Array.from(root.querySelectorAll(REVEAL_SELECTOR)).indexOf(element);
      element.style.setProperty("--reveal-delay", `${Math.max(0, Math.min(index % 5, 4)) * 55}ms`);
      if (reducedMotion || !("IntersectionObserver" in window)) {
        element.classList.add("is-visible");
      } else {
        observer?.observe(element);
      }
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;
          element.dataset.scrollDirection = scrollDirection;
          if (entry.isIntersecting) element.classList.add("is-visible");
          else element.classList.remove("is-visible");
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    }

    const scan = () => root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(reveal);
    scan();
    const mutationObserver = new MutationObserver(scan);
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer?.disconnect();
      window.removeEventListener("scroll", updateScrollDirection);
    };
  }, []);

  return null;
}
