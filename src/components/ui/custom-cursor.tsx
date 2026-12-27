import { useEffect, useRef } from "react";

// The native pointer remains in place, including over editable fields.
export function CustomCursor() {
  const tag = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = tag.current!;
    const move = (e: PointerEvent) => {
      const target = (e.target as Element).closest<HTMLElement>("[data-hint], a[target=_blank]");
      const label = target?.dataset.hint ?? (target ? "Open ↗" : "");
      if (node.textContent !== label) node.textContent = label;
      if (label)
        node.style.transform = `translate(${Math.min(innerWidth - 125, e.clientX + 16)}px,${Math.min(innerHeight - 34, e.clientY + 18)}px)`;
    };
    const hide = () => {
      node.textContent = "";
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", hide);
    window.addEventListener("keydown", hide);
    window.addEventListener("blur", hide);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("keydown", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);
  return <span ref={tag} className="cursor-label" aria-hidden />;
}
