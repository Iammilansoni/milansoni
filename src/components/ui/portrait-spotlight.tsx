import { useRef, useEffect, type PointerEvent } from "react";

// This layer stays in the frame while the photograph pans behind it.
export function PortraitSpotlight() {
  const release = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(release.current), []);
  function reveal(event: PointerEvent<HTMLButtonElement>) {
    const layer = event.currentTarget;
    window.clearTimeout(release.current);
    const bounds = layer.getBoundingClientRect();
    layer.style.setProperty("--spot-x", event.clientX - bounds.left + "px");
    layer.style.setProperty("--spot-y", event.clientY - bounds.top + "px");
    layer.dataset.lit = "true";
  }

  return (
    <button
      type="button"
      className="portrait-spotlight"
      aria-label="Reveal local colour in the portrait"
      onPointerMove={reveal}
      onPointerDown={reveal}
      onPointerUp={(e) => {
        if (e.pointerType !== "touch") return;
        const layer = e.currentTarget;
        release.current = window.setTimeout(() => {
          delete layer.dataset.lit;
        }, 1300);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") delete e.currentTarget.dataset.lit;
      }}
      onPointerCancel={(e) => delete e.currentTarget.dataset.lit}
      onBlur={(e) => delete e.currentTarget.dataset.lit}
      onClick={(e) => {
        if (e.detail !== 0) return;
        const layer = e.currentTarget;
        layer.style.removeProperty("--spot-x");
        layer.style.removeProperty("--spot-y");
        if (layer.dataset.lit) delete layer.dataset.lit;
        else layer.dataset.lit = "true";
      }}
    />
  );
}
