// components/AureusShowcase.tsx
import Image from "next/image";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.aureus.app";
const SITE_URL = "https://www.aureus.fit";

const FEATURES = [
  { label: "Muscle heatmaps", tone: "red" },
  { label: "1RM predictions", tone: "gold" },
  { label: "Weekly AI reviews", tone: "blue" },
  { label: "Achievement timeline", tone: "green" },
] as const;

const PHONES = [
  {
    src: "/aureus/heatmap.png",
    alt: "Aureus training frequency screen with a front and back muscle heatmap",
    position: "left",
  },
  {
    src: "/aureus/logging.png",
    alt: "Aureus logging a pull day: deadlift warm-up sets ticked off, working sets still to go",
    position: "center",
  },
  {
    src: "/aureus/timeline.png",
    alt: "Aureus achievement timeline with a DOTS score milestone, a bodyweight goal and the 1000 lb club",
    position: "right",
  },
] as const;

export function AureusShowcase() {
  return (
    <section className="section" id="aureus">
      <div className="container">
        <div className="sectionContent">
          <article className="aur">
            <div className="aurCopy">
              <div className="aurBrand">
                <Image
                  src="/aureus/icon.png"
                  alt=""
                  width={44}
                  height={44}
                  className="aurIcon"
                />
                <div>
                  <p className="aurName">Aureus</p>
                  <p className="aurKind">Strength training app</p>
                </div>
              </div>

              <h2 className="aurTitle">
                Training, with <span className="aurGold">intention.</span>
              </h2>

              <p className="aurText">
                An app I designed and built. It logs every set, maps your volume
                across every muscle, and turns your training history into clear
                weekly feedback on what to change.
              </p>

              <ul className="aurChips">
                {FEATURES.map((f) => (
                  <li key={f.label} data-tone={f.tone}>
                    {f.label}
                  </li>
                ))}
              </ul>

              <div className="aurActions">
                <a
                  className="aurBtn"
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get it on Google Play
                </a>
                <a
                  className="aurLink"
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  aureus.fit <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="aurStage">
              {PHONES.map((p) => (
                <div key={p.src} className="aurPhone" data-pos={p.position}>
                  <div className="aurScreen">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 900px) 40vw, 260px"
                    />
                  </div>
                  <Image
                    src="/aureus/frame.png"
                    alt=""
                    fill
                    className="aurFrame"
                    sizes="(max-width: 900px) 40vw, 260px"
                  />
                </div>
              ))}

              <div className="aurInsight" aria-hidden="true">
                <p className="aurInsightLabel">Focus for next week</p>
                <p className="aurInsightBody">
                  Add 5+ sets of long-head biceps work to rebalance your arms.
                </p>
              </div>

              <div className="aurTimer" aria-hidden="true">
                <Image
                  src="/aureus/rest-timer.png"
                  alt=""
                  width={626}
                  height={866}
                  sizes="150px"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
