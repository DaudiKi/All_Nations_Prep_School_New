import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import AboutStats from "@/components/sections/AboutStats";
import ActivityCard from "@/components/sections/ActivityCard";
import BenefitSection from "@/components/sections/BenefitSection";
import BlogCard from "@/components/sections/BlogCard";
import CtaSection from "@/components/sections/CtaSection";
import HomeHero from "@/components/sections/HomeHero";
import StackedPrograms from "@/components/sections/StackedPrograms";
import TeacherSection from "@/components/sections/TeacherSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import WaveDivider from "@/components/sections/WaveDivider";
import { activities } from "@/data/content";
import { img } from "@/data/site";
import { posts } from "@/data/blog";
import { programs } from "@/data/programs";
import styles from "./home.module.css";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WaveDivider variant="cloud" />

      <AboutStats />
      <WaveDivider variant="cloud" flip reverse background="var(--c-cream)" />

      <BenefitSection />
      <WaveDivider variant="grass" />

      {/* ---- Programmes: the stacked cards ---- */}
      <section className={styles.service} aria-label="Services">
        <div className={styles.serviceInner}>
          <SplitText as="h2" className="t-h2" text="Programs Designed for Growing Minds" />
          <StackedPrograms items={programs.slice(0, 3)} topStart={180} step={85} />

          <span className={styles.serviceDecoLeft}>
            <Drift
              className={styles.deco}
              src={img("66SBbfhkjy7ZkfTmknxtUP9Bck.png")}
              to={{ x: 0, y: 15, scale: 0.8 }}
              style={{ aspectRatio: "1.007463" }}
            />
          </span>
          <span className={styles.serviceDecoRight}>
            <Drift
              className={styles.deco}
              src={img("TiniVwaPaojpxp4972rfpZ3qQ.png")}
              to={{ x: -25, y: 15, scale: 0.8 }}
              style={{ aspectRatio: "0.983491" }}
            />
          </span>
        </div>
      </section>
      <WaveDivider variant="hill" />

      {/* ---- Activities ---- */}
      <section className={styles.activity} aria-label="Activities">
        <div className={styles.activityInner}>
          <SplitText as="h2" className="t-h2" text="Our Activities" />
          <div className={styles.activityGrid}>
            {activities.map((activity, i) => (
              <Appear key={activity.title} y={-30} delay={(i % 2) * 0.2} amount={0.5}>
                <ActivityCard title={activity.title} image={activity.image} tall={activity.tall} />
              </Appear>
            ))}
          </div>
        </div>
      </section>
      <WaveDivider variant="cloud" />

      <TeacherSection />
      <WaveDivider variant="hill" background="var(--c-cream)" />

      {/* ---- Blog ---- */}
      <section className={styles.blog} aria-label="Latest blog posts">
        <div className={styles.blogInner}>
          <Appear className={styles.blogHead} y={30}>
            <SplitText
              as="h2"
              className={`t-h2 ta-start ${styles.blogTitle}`}
              text="Useful Insights for Growing Families"
            />
            <p className={`t-body ${styles.blogLede}`}>
              Explore helpful parenting tips, early learning advice, and fun activities to support
              your child’s development at home &amp; school.
            </p>
          </Appear>

          <div className={styles.blogGrid}>
            {posts.slice(1, 4).map((post, i) => (
              <Appear key={post.slug} y={30} delay={i * 0.08} amount={0.1}>
                <BlogCard post={post} />
              </Appear>
            ))}
          </div>

          <Drift
            className={styles.blogDeco}
            src={img("x3JkEkyYHvtICH3RtnrkKM9fj0g.png")}
            to={{ x: -55, y: 15, scale: 0.8 }}
          />
        </div>
      </section>
      <WaveDivider variant="hill" />

      <TestimonialSection />
      <CtaSection />
    </>
  );
}
