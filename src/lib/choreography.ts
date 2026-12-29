import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function choreograph(page: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      const small = matchMedia("(max-width: 760px)").matches;
      const select = gsap.utils.selector(page);
      for (const [i, art] of select(".project-art").entries()) {
        gsap.from(art, {
          scrollTrigger: { trigger: art, start: "top 100%", end: "top 62%", scrub: true },
          clipPath: "inset(6% 8%)",
          rotationY: small ? 0 : 7,
          transformPerspective: 1100,
          xPercent: (i % 2 ? 1 : -1) * (small ? 2 : 6),
          ease: "none",
        });
      }
      gsap.from(select(".laurel"), {
        scrollTrigger: {
          trigger: select(".winner")[0],
          start: "top bottom",
          end: "top 48%",
          scrub: true,
        },
        scale: 0.78,
        rotate: -9,
        ease: "none",
      });
      gsap.fromTo(
        select(".bio img"),
        { yPercent: -6, scale: 1.16 },
        {
          yPercent: 3,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: select(".bio figure")[0],
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.from(select(".bio figure"), {
        clipPath: "inset(0 0 22%)",
        ease: "none",
        scrollTrigger: {
          trigger: select(".bio figure")[0],
          start: "top bottom",
          end: "top 55%",
          scrub: true,
        },
      });
      for (const text of select(
        ".chapter .headline, .lab .headline, .job h3, .bio-copy h2, .story h3",
      )) {
        gsap.from(text, {
          scrollTrigger: { trigger: text, start: "top 100%", end: "top 82%", scrub: true },
          clipPath: "inset(0 -10% 65% -10%)",
          x: -12,
          y: 9,
          ease: "none",
        });
      }
    },
    page,
  );
  // Switching project views or opening the tooling list moves all later triggers.
  const observer = new ResizeObserver(() => ScrollTrigger.refresh());
  observer.observe(page);
  return () => {
    observer.disconnect();
    media.revert();
  };
}
