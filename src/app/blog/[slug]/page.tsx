import type { Metadata } from "next";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import Appear from "@/components/motion/Appear";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import WaveDivider from "@/components/sections/WaveDivider";
import Ticker from "@/components/ui/Ticker";
import { getPost, postBody, posts } from "@/data/blog";
import { site } from "@/data/site";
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

/**
 * The hairline between the rail's rows: a scrolling row of 5px blocks at 20%
 * black, 4px apart — the same marching dash used for the dividers elsewhere.
 */
const DashRule = () => (
  <div className={styles.rule}>
    <Ticker direction="horizontal" velocity={20} gap={4} repeat={40}>
      <span className={styles.dash} />
    </Ticker>
  </div>
);

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        title={post.title}
        badge={postBody.heroLogo}
        width={{ desktop: 957 }}
        badgePlacement={{ left: "7%", top: "90%", width: 96 }}
        badgeDrift={{ x: -20, y: -20, duration: 5 }}
      />

      <section className={styles.article} aria-label="Blog article">
        <div className={styles.container}>
          <Appear className={styles.body} y={30}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.cover} src={post.image} alt={post.title} />

            <div className={styles.block}>
              <h3 className="t-h3">{postBody.heading}</h3>
              {postBody.intro.map((p) => (
                <p className="t-body" key={p}>
                  {p}
                </p>
              ))}

              <blockquote className={styles.quote}>
                <p>{postBody.quote.text}</p>
                <p>{postBody.quote.author}</p>
              </blockquote>
            </div>

            {postBody.sections.map((section) => (
              <div className={styles.block} key={section.heading}>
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

          {/* The meta rail sticks 180px below the top while the article scrolls. */}
          <aside className={styles.aside}>
            <div className={styles.group}>
              <div className={styles.row}>
                <p className="t-body">Editor</p>
                <div className={styles.editor}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={postBody.editor.avatar} alt="" />
                  <p className="t-body">{postBody.editor.name}</p>
                </div>
              </div>
              <DashRule />
            </div>

            <div className={styles.group}>
              <div className={styles.row}>
                <p className="t-body">Date</p>
                <p className="t-body">{post.date}</p>
              </div>
              <DashRule />
            </div>

            <div className={styles.shareGroup}>
              <p className="t-body">Share</p>
              <div className={styles.row}>
                {postBody.share(`${site.url}/blog/${post.slug}`, post.title).map((link, i) => (
                  <Fragment key={link.label}>
                    {i > 0 ? <span className={`t-body ${styles.slash}`}>/</span> : null}
                    <a className={`t-body ${styles.shareLink}`} href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </Fragment>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <WaveDivider variant="cloud" />
      <CtaSection />
    </>
  );
}
