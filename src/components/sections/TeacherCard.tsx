import { img } from "@/data/site";
import styles from "./TeacherCard.module.css";
import type { Teacher } from "@/data/content";

/** The scalloped frame the portraits sit in, applied as an alpha mask. */
const STARBURST = img("njN9iFmR8sA4mEWH8y4g56xfhoQ.png");

export default function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <article className={styles.card} aria-label="Team member">
      <div
        className={styles.photo}
        style={{
          maskImage: `url('${STARBURST}')`,
          WebkitMaskImage: `url('${STARBURST}')`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={teacher.photo} alt={teacher.name} />
      </div>
      <div className={styles.titles}>
        <h5 className="t-h5">{teacher.name}</h5>
        <p className="t-small">{teacher.role}</p>
      </div>
    </article>
  );
}
