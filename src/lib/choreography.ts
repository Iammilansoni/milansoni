import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function choreograph(page: HTMLElement, progress: { value: number }) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      const small = matchMedia("(max-width: 760px)").matches;
      const select = gsap.utils.selector(page);
      const hero = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: page,
          start: "top top",
          end: () => "+=" + innerHeight,
          scrub: true,
        },
      });
      hero
        .to(progress, { value: 1 }, 0)
        .to(
          select(".render"),
          { yPercent: small ? 9 : 38, xPercent: small ? 3 : 11, scale: 0.84, opacity: 0.26 },
          0,
        );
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
      for (const text of select(".headline, .job h3, .bio-copy h2, .story h3")) {
        gsap.from(text, {
          scrollTrigger: { trigger: text, start: "top 100%", end: "top 82%", scrub: true },
          clipPath: "inset(0 -10% 65% -10%)",
          x: -12,
          y: 9,
          ease: "none",
        });
      }
      const lines = select(".type-break div");
      const lean = gsap.quickTo(lines, "skewX", { duration: 0.34, ease: "power2.out" });
      const reset = gsap.delayedCall(0.12, () => lean(0)).pause();
      const travel = small ? 19 : 43;
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: select(".type-break")[0],
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              if (!small) {
                lean(gsap.utils.clamp(-3, 3, self.getVelocity() / 700));
                reset.restart(true);
              }
            },
          },
        })
        .fromTo(lines[0], { x: -(travel + 3) + "vw" }, { x: "-3vw" }, 0)
        .fromTo(lines[1], { x: "-5vw" }, { x: -(travel + 5) + "vw" }, 0);
    },
    page,
  );
  return () => media.revert();
}
