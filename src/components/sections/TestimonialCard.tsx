import { StarIcon } from "@/components/ui/Icons";
import type { Testimonial } from "@/data/content";
import styles from "./TestimonialCard.module.css";

export default function TestimonialCard({
  item,
  bg,
}: {
  item: Testimonial;
  bg: string;
}) {
  return (
    <article className={styles.card} style={{ backgroundColor: bg }} aria-label="Parent testimonial">
      <div className={styles.stars} aria-label="Rated 5 out of 5">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} className={styles.star} />
        ))}
      </div>
      <p className="t-small">{item.quote}</p>
      <div className={styles.author}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={item.mark ? styles.mark : undefined} src={item.avatar} alt="" />
        <p className="t-h5">{item.name}</p>
      </div>
    </article>
  );
}
