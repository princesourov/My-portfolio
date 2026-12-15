import { useLayoutEffect, useState } from "react";

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)");
const root = typeof document !== "undefined" && document.documentElement;

function readMotion() {
  try {
    const choice = localStorage.getItem("sourov-motion");
    if (choice) return choice === "on";
  } catch {
    // A blocked storage API should not block the page.
  }
  return !reduced.matches;
}

export function useMotion() {
  const [enabled, setEnabled] = useState(null);

  useLayoutEffect(() => {
    if (enabled === null) {
      setEnabled(readMotion());
      return;
    }
    root.dataset.motion = enabled ? "on" : "off";
  }, [enabled]);

  useLayoutEffect(() => {
    const followSystem = () => setEnabled(!reduced.matches);
    reduced.addEventListener("change", followSystem);
    return () => reduced.removeEventListener("change", followSystem);
  }, []);

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    try {
      if (next === !reduced.matches) localStorage.removeItem("sourov-motion");
      else localStorage.setItem("sourov-motion", next ? "on" : "off");
    } catch {
      // Keep the choice for the current page.
    }
  }

  return { enabled: enabled ?? false, toggle };
}

// Replay entrances only after the whole item has left the viewport.
export function useEntrances(scope, selector, revision) {
  useLayoutEffect(() => {
    const items = scope.current.querySelectorAll(selector);
    if (!window.IntersectionObserver) {
      items.forEach((item) => item.classList.add("arrive"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.classList.toggle("arrive", isIntersecting);
        }
      },
      { rootMargin: "12px 0px" },
    );
    for (const item of items) {
      item.classList.toggle("arrive", item.getBoundingClientRect().top < window.innerHeight);
      observer.observe(item);
    }
    return () => observer.disconnect();
  }, [scope, selector, revision]);
}

// Pointer positions are local to the artwork and never stored in React state.
export function followPointer({ currentTarget: node, clientX, clientY, pointerType }) {
  if (pointerType !== "mouse" || root.dataset.motion !== "on") return;
  const rect = node.getBoundingClientRect();
  node.style.setProperty("--px", (clientX - rect.left) / rect.width - 0.5);
  node.style.setProperty("--py", (clientY - rect.top) / rect.height - 0.5);
}

export function resetPointer({ currentTarget: node }) {
  node.style.removeProperty("--px");
  node.style.removeProperty("--py");
}
