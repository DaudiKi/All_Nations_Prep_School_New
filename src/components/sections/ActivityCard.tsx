import styles from "./ActivityCard.module.css";

export default function ActivityCard({
  title,
  image,
  tall = false,
}: {
  title: string;
  image: string;
  tall?: boolean;
}) {
  return (
    <article className={styles.card} aria-label="Activity">
      <div className={styles.media} data-tall={tall ? "true" : "false"}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={title} />
      </div>
      <h5 className={`t-h5 ${styles.title}`}>{title}</h5>
    </article>
  );
}
