import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Appear from "@/components/motion/Appear";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";
import Button from "@/components/ui/Button";
import Ticker from "@/components/ui/Ticker";
import { getProgram, programDetail, programs } from "@/data/programs";
import styles from "./program.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return {};
  return { title: program.title, description: program.excerpt };
}

/** Horizontal dashed rule, animated, used between the fact rows. */
const DashRule = ({ color }: { color: string }) => (
  <div className={styles.dashRule}>
    <Ticker direction="horizontal" velocity={20} gap={4} repeat={60}>
      <span className={styles.dash} style={{ backgroundColor: color }} />
    </Ticker>
  </div>
);

export default async function ProgramDetailPage({ params }: Params) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  const { intro, approach, educators, steps, sideImages, facts, factsBackground } = programDetail;

  return (
    <>
      <PageHero
        title={program.title}
        badge={programDetail.heroLogo}
        width={{ desktop: "none" }}
        badgePlacement={{ left: "93%", top: "81%", width: 80, widthTablet: 95 }}
        badgeDrift={{ x: 20, y: -50, rotate: 20, duration: 6 }}
      />

      <section className={styles.details} aria-label="Program details">
        <div className={styles.container}>
          <div className={styles.main}>
            <Appear className={styles.cover} y={30}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={program.image} alt={`${program.title} at Bloomy`} />
            </Appear>

            <Appear className={styles.prose} y={30} delay={0.05}>
              <h3 className="t-h3">{intro.heading}</h3>
              {intro.paragraphs.map((p) => (
                <p className="t-body" key={p}>
                  {p}
                </p>
              ))}

              <h3 className="t-h3">{approach.heading}</h3>
              <p className="t-body">{approach.body}</p>
              <ul className={styles.list}>
                {approach.bullets.map((b) => (
                  <li className="t-body" key={b}>
                    {b}
                  </li>
                ))}
              </ul>

              <h3 className="t-h3">{educators.heading}</h3>
              {educators.paragraphs.map((p) => (
                <p className="t-body" key={p}>
                  {p}
                </p>
              ))}

              <div className={styles.pair}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.pairWide} src={sideImages[0]} alt="" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.pairTall} src={sideImages[1]} alt="" />
              </div>

              <h3 className="t-h3">{steps.heading}</h3>
              {steps.paragraphs.map((p) => (
                <p className="t-body" key={p}>
                  {p}
                </p>
              ))}
              <ul className={styles.list}>
                {steps.bullets.map((b) => (
                  <li className="t-body" key={b}>
                    {b}
                  </li>
                ))}
              </ul>
              <p className="t-body">{steps.closing}</p>
            </Appear>
          </div>

          <Appear className={styles.aside} y={30} delay={0.1}>
            <div className={styles.card} style={{ backgroundColor: program.bg }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.cardImage} src={factsBackground} alt="" />

              <div className={styles.facts}>
                <div className={styles.fact}>
                  <p className="t-small">{facts.startDate.label}</p>
                  <p className="t-h5">{facts.startDate.value}</p>
                </div>
                <DashRule color={program.accent} />

                <div className={styles.fact}>
                  <p className="t-small">{facts.ages.label}</p>
                  <p className="t-h5">
                    {program.ageFrom} Years – {program.ageTo} Years
                  </p>
                </div>
                <DashRule color={program.accent} />

                <div className={styles.fact}>
                  <p className="t-small">{facts.duration.label}</p>
                  <p className="t-h5">{facts.duration.value}</p>
                </div>
                <DashRule color={program.accent} />

                <div className={styles.fact}>
                  <p className="t-small">{facts.style.label}</p>
                  <p className="t-h5">{facts.style.value}</p>
                </div>

                <Button href="/contact" label="Join Program" />
              </div>
            </div>
          </Appear>
        </div>
      </section>

      <WaveDivider variant="hill" />
      <CtaSection />
    </>
  );
}
