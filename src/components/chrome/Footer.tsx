import Image from "next/image";
import Link from "next/link";
import Appear from "@/components/motion/Appear";
import Drift from "@/components/motion/Drift";
import { MailIcon, PhoneIcon, PinIcon, SocialIcon } from "@/components/ui/Icons";
import { footerMenus, site, socials } from "@/data/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Appear className={styles.container} y={30}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.brandHead}>
              <Link className={styles.logo} href="/" aria-label={`${site.name} home`}>
                <Drift
                  className={styles.logoMark}
                  src={site.logoMarkLight}
                  to={{ rotate: 360 }}
                  mode="loop"
                />
                <Image src={site.logoWordLight} alt={site.name} width={148} height={41} unoptimized />
              </Link>
              <p className="t-small">{site.tagline}</p>
            </div>

            <ul className={styles.contact}>
              <li>
                <PinIcon className={styles.contactIcon} />
                <a className="t-small" href={site.mapUrl} target="_blank" rel="noreferrer">
                  {site.address}
                </a>
              </li>
              <li>
                <PhoneIcon className={styles.contactIcon} />
                <a className="t-small" href={`tel:${site.phone}`}>
                  {site.phone}
                </a>
              </li>
              <li>
                <MailIcon className={styles.contactIcon} />
                <a className="t-small" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.menus}>
            {footerMenus.map((menu) => (
              <nav className={styles.menu} key={menu.title} aria-label={menu.title}>
                <p className="t-label" style={{ color: "var(--c-black)" }}>
                  {menu.title}
                </p>
                <ul>
                  {menu.links.map((link) => (
                    <li key={link.label}>
                      <Link className={`t-small ${styles.menuLink}`} href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.dashedRule} aria-hidden="true" />
          <div className={styles.bottomRow}>
            <p className="t-small">{site.copyright}</p>
            <ul className={styles.socials}>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                    <SocialIcon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Appear>

      <div className={styles.baseline} aria-hidden="true" />
    </footer>
  );
}
