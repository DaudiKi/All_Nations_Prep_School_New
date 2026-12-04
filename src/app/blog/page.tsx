import type { Metadata } from "next";
import Link from "next/link";
import Appear from "@/components/motion/Appear";
import BlogCard from "@/components/sections/BlogCard";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";
import { posts } from "@/data/blog";
import { img } from "@/data/site";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "News & circulars",
  description:
    "Circulars, term dates, events and letters home from All Nations Prep School.",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        title="News & Circulars"
        subtitle="Circulars, term dates, events and letters home. The notices below are placeholders — each will carry the school's own text once the office publishes it."
        badge={img("xarCGu0Sc24tclIratOx58Dw.svg")}
        width={{ desktop: 719, tablet: 559, phone: 429 }}
        badgeDrift={{ x: 50, y: 10, duration: 5, mode: "mirror" }}
      />

      <section className={styles.blog} aria-label="Blog posts">
        <div className={styles.inner}>
          <Appear className={styles.featuredWrap} y={30} amount={0.05}>
            <Link
              className={styles.featured}
              href={`/blog/${featured.slug}`}
              style={{ backgroundColor: featured.bg }}
              aria-label="Blog post"
            >
              <div className={styles.featuredText}>
                <h3 className={`t-h3 ${styles.featuredTitle}`}>{featured.title}</h3>
                <p className="t-body">{featured.excerpt}</p>
                <div className={styles.meta}>
                  <p className="t-small">{featured.date}</p>
                  <p className="t-small">{featured.readTime}</p>
                </div>
              </div>
              <div className={styles.featuredMedia}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={featured.image} alt={featured.title} />
              </div>
            </Link>
          </Appear>

          <div className={styles.grid}>
            {rest.map((post, i) => (
              <Appear key={post.slug} y={30} delay={(i % 3) * 0.08} amount={0.1}>
                <BlogCard post={post} />
              </Appear>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider variant="cloud" />
      <CtaSection />
    </>
  );
}
