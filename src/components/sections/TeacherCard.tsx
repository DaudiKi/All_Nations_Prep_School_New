import styles from "./TeacherCard.module.css";
import type { Teacher } from "@/data/content";

export default function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <article className={styles.card} aria-label="Team member">
      <div className={styles.photo}>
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
