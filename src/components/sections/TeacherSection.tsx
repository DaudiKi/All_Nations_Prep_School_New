import Appear from "@/components/motion/Appear";
import SplitText from "@/components/motion/SplitText";
import TeacherCard from "./TeacherCard";
import { featuredTeachers } from "@/data/content";
import { FRAMER } from "@/data/site";
import styles from "./TeacherSection.module.css";

/**
 * "Guiding Little Minds With Care" — the three featured educators.
 * The cards drop in from above (-30px) rather than rising, as in the design.
 */
export default function TeacherSection() {
  return (
    <section className={styles.section} aria-label="Teaching team">
      <div className={styles.container}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.deco1} src={`${FRAMER}/w7XnwO5gj3TTVffhkPzCJGT5OM.png`} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.deco2} src={`${FRAMER}/9GF0Y7zzNo3bcLjbpeY9YnNnOE.png`} alt="" />

        <SplitText as="h2" className={`t-h2 ${styles.title}`} text="Guiding Little Minds With Care" />

        <div className={styles.cards}>
          {featuredTeachers.map((teacher, i) => (
            <Appear key={teacher.name} y={-30} delay={i * 0.1} className={styles.slot}>
              <TeacherCard teacher={teacher} />
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
