import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import SplitText from "@/components/motion/SplitText";
import TeacherCard from "./TeacherCard";
import { featuredTeachers } from "@/data/content";
import { img } from "@/data/site";
import styles from "./TeacherSection.module.css";

/**
 * "Guiding Little Minds With Care" — the three featured educators.
 * The cards drop in from above (-30px) rather than rising, as in the design.
 */
export default function TeacherSection() {
  return (
    <section className={styles.section} aria-label="Teaching team">
      <div className={styles.container}>
<span className={styles.deco1}>
          <Drift
            className={styles.deco}
            src={img("w7XnwO5gj3TTVffhkPzCJGT5OM.png")}
            to={{ y: 60 }}
            duration={7}
          />
        </span>
        <span className={styles.deco2}>
          <Drift
            className={styles.deco}
            src={img("9GF0Y7zzNo3bcLjbpeY9YnNnOE.png")}
            to={{ x: 10, y: -50 }}
            duration={7}
          />
        </span>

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
