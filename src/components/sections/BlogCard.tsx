import Link from "next/link";
import type { Post } from "@/data/blog";
import styles from "./BlogCard.module.css";

export default function BlogCard({ post, showExcerpt = false }: { post: Post; showExcerpt?: boolean }) {
  return (
    <Link
      className={styles.card}
      href={`/blog/${post.slug}`}
      style={{ backgroundColor: post.bg }}
      aria-label="Blog post"
    >
      <div className={styles.media}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} alt={post.title} />
      </div>
      <div className={styles.body}>
        <h5 className={`t-h5 ta-start ${styles.title}`}>{post.title}</h5>
        {showExcerpt ? <p className="t-small">{post.excerpt}</p> : null}
        <div className={styles.meta}>
          <p className="t-small">{post.date}</p>
          <p className="t-small">{post.readTime}</p>
        </div>
      </div>
    </Link>
  );
}
