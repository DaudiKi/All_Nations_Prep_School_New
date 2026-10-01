import Appear from "@/components/motion/Appear";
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
import { posts } from "@/data/blog";
import { programs } from "@/data/programs";
import styles from "./home.module.css";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WaveDivider variant="cloud" duration={48} />

      <AboutStats />
      <WaveDivider variant="cloud" flip duration={48} reverse background="var(--c-cream)" />

      <BenefitSection />
      <WaveDivider variant="grass" duration={56} />

      {/* ---- Programmes: the stacked cards ---- */}
      <section className={styles.service} aria-label="Services">
        <div className={styles.serviceInner}>
          <SplitText as="h2" className="t-h2" text="Programs Designed for Growing Minds" />
          <StackedPrograms items={programs.slice(0, 3)} topStart={180} step={85} />
        </div>
      </section>
      <WaveDivider variant="hill" duration={60} />

      {/* ---- Activities ---- */}
      <section className={styles.activity} aria-label="Activities">
        <div className={styles.activityInner}>
          <SplitText as="h2" className="t-h2" text="Our Activities" />
          <div className={styles.activityGrid}>
            {activities.map((activity, i) => (
              <Appear key={activity.title} y={-30} delay={(i % 2) * 0.08} amount={0.1}>
                <ActivityCard title={activity.title} image={activity.image} tall={i % 3 === 1} />
              </Appear>
            ))}
          </div>
        </div>
      </section>
      <WaveDivider variant="cloud" duration={48} />

      <TeacherSection />
      <WaveDivider variant="hill" duration={60} background="var(--c-cream)" />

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
        </div>
      </section>
      <WaveDivider variant="hill" duration={60} />

      <TestimonialSection />
      <CtaSection />
    </>
  );
}
