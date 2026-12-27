import { useEffect, useState, useRef } from "react";
import { Pause, Play } from "lucide-react";

export function WebGLBackground({ progress }: { progress: { value: number } }) {
  const canvas = useRef<HTMLCanvasElement>(null),
    paused = useRef(false);
  const [stopped, stop] = useState(false);
  const [live, setLive] = useState(false);
  const [request3D, enable3D] = useState(false);
  const [failed, fail] = useState(false);
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion:reduce)");
    const update = () => {
      setReduce(query.matches);
      if (query.matches) setLive(false);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const el = canvas.current!;
    if (reduce || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    if (!request3D && matchMedia("(max-width:760px), (pointer:coarse)").matches) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const fallback = () => {
      if (!cancelled) {
        setLive(false);
        fail(true);
      }
    };
    const timer = setTimeout(
      () => {
        import("./instrument")
          .then(({ mountInstrument }) => {
            if (cancelled) return;
            dispose = mountInstrument(el, progress, paused);
            setLive(true);
          })
          .catch(fallback);
      },
      request3D ? 0 : 450,
    );
    el.addEventListener("webglcontextlost", fallback);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      dispose?.();
      delete el.dataset.ready;
      el.removeEventListener("webglcontextlost", fallback);
    };
  }, [progress, reduce, request3D]);
  return (
    <figure className="instrument">
      <div className="render">
        <img
          src="/core.webp"
          srcSet="/core-small.webp 720w, /core.webp 1384w"
          sizes="(max-width:760px) 95vw, 54vw"
          fetchPriority="high"
          alt="Exploded view of a layered computational core"
          width="1400"
          height="1400"
        />
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <figcaption className="figure-key micro">
        <span>Fig. 01</span>
        <i />
        Computational core
        {!live && !failed && (
          <button
            className="enable-3d"
            aria-label="Enable interactive 3D"
            onClick={() => enable3D(true)}
            disabled={request3D}
          >
            {request3D ? "…" : "3D"}
          </button>
        )}
        {live && !reduce && (
          <button
            aria-label={stopped ? "Resume motion" : "Pause motion"}
            onClick={() => {
              paused.current = !paused.current;
              stop(paused.current);
              canvas.current?.dispatchEvent(new Event("resume"));
            }}
          >
            {stopped ? <Play size={12} /> : <Pause size={12} />}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
