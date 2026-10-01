import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Appear from "@/components/motion/Appear";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";
import { getPost, postBody, posts } from "@/data/blog";
import styles from "./post.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero title={post.title} badge={postBody.heroLogo} narrow />

      <section className={styles.article} aria-label="Blog article">
        <div className={styles.container}>
          <Appear className={styles.body} y={30}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.cover} src={post.image} alt={post.title} />

            <h3 className="t-h3">{postBody.heading}</h3>
            {postBody.intro.map((p) => (
              <p className="t-body" key={p}>
                {p}
              </p>
            ))}

            <blockquote className={styles.quote}>
              <p className="t-h5">{postBody.quote.text}</p>
              <p className="t-small">{postBody.quote.author}</p>
            </blockquote>

            {postBody.sections.map((section) => (
              <div className={styles.section} key={section.heading}>
                <h3 className="t-h3">{section.heading}</h3>
                {section.paragraphs.map((p) => (
                  <p className="t-body" key={p}>
                    {p}
                  </p>
                ))}
                {section.images.length ? (
                  <div className={styles.pair}>
                    {section.images.map((src) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={src} src={src} alt="" />
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </Appear>

          <Appear className={styles.aside} y={30} delay={0.1}>
            <div className={styles.metaCard}>
              <div className={styles.metaRow}>
                <p className="t-small">Editor</p>
                <div className={styles.editor}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={postBody.editor.avatar} alt="" />
                  <p className="t-body-med">{postBody.editor.name}</p>
                </div>
              </div>
              <div className={styles.metaRow}>
                <p className="t-small">Date</p>
                <p className="t-body-med">{post.date}</p>
              </div>
            </div>

            <div className={styles.share}>
              <p className="t-small">Share</p>
              <div className={styles.shareLinks}>
                {postBody.share.map((link, i) => (
                  <span key={link.label}>
                    <a className="t-body-med" href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                    {i < postBody.share.length - 1 ? <span className={styles.slash}>/</span> : null}
                  </span>
                ))}
              </div>
            </div>
          </Appear>
        </div>
      </section>

      <WaveDivider variant="hill" duration={60} />
      <CtaSection />
    </>
  );
}
