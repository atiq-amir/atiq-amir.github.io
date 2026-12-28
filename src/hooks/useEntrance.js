import { useEffect, useRef } from "react";

// Holds an element's entrance animations (class "waiting") until it is on
// screen, so they are actually seen. Without scripting nothing is held back.
export function useEntrance() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    element.classList.add("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.remove("waiting");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
