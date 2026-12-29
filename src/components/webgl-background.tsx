import { useEffect, useState, useRef } from "react";
import { Pause, Play } from "lucide-react";

export function WebGLBackground({ step }: { step: number }) {
  const progress = useRef({ value: 0 });
  const canvas = useRef<HTMLCanvasElement>(null),
    paused = useRef(false);
  const [stopped, stop] = useState(false);
  const [live, setLive] = useState(false);

  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    progress.current.value = step / 6;
    canvas.current?.dispatchEvent(new Event("resume"));
  }, [step]);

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

    let dispose: (() => void) | undefined;
    let cancelled = false;
    const fallback = () => {
      if (!cancelled) {
        setLive(false);
      }
    };

    import("./instrument")
      .then(({ mountInstrument }) => {
        if (cancelled) return;
        dispose = mountInstrument(el, progress.current, paused);
        setLive(true);
      })
      .catch(fallback);

    el.addEventListener("webglcontextlost", fallback);
    return () => {
      cancelled = true;
      dispose?.();
      delete el.dataset.ready;
      el.removeEventListener("webglcontextlost", fallback);
    };
  }, [reduce]);
  return (
    <figure className="instrument">
      <div className="render">
        <img
          src="/core.webp"
          srcSet="/core-small.webp 720w, /core.webp 1384w"
          sizes="26vh"
          alt="Exploded view of a layered computational core"
          width="1400"
          height="1400"
        />
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <figcaption className="figure-key micro">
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
