import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { SITE } from "@/lib/site";
import { Magnetic } from "@/components/ui/magnetic";
import { TextRoll } from "@/components/ui/text-roll";
import { WebGLBackground } from "@/components/webgl-background";

export function Hero({ progress }: { progress: { value: number } }) {
  return (
    <section className="opening" aria-labelledby="name">
      <div className="hero-copy">
        <p className="signal micro">Available for work</p>
        <h1 id="name">
          <span>MILAN</span> <span>SONI</span>
        </h1>
        <p className="role">
          AI Engineer <em>&amp;</em> Backend Developer
        </p>
        <p className="pitch">I build AI products and the backend systems behind them.</p>
        <div className="actions">
          <Magnetic>
            <a href="#work" className="pill">
              <TextRoll text="Selected work" />
              <ArrowDown className="down-icon" size={18} />
            </a>
          </Magnetic>
          <a className="line-link" href="/Milan_Soni_Resume.pdf" download>
            Résumé <Download size={16} className="down-icon" />
          </a>
        </div>
      </div>
      <WebGLBackground progress={progress} />
      <div className="hero-bottom">
        <div className="socials">
          {(["github", "linkedin"] as const).map((s, i) => (
            <a
              key={s}
              className="line-link"
              href={SITE.socials[s]}
              target="_blank"
              rel="noreferrer"
            >
              {i ? "LinkedIn" : "GitHub"}
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
        <a className="scroll-link micro" href="#index">
          <ArrowDown size={15} /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
