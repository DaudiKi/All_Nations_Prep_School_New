import Image from "next/image";
import Link from "next/link";
import Appear from "@/components/motion/Appear";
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
                {/* The brand book forbids altering the logo, so it sits still. */}
                <Image
                  className={styles.logoMark}
                  src={site.logoMarkLight}
                  alt=""
                  width={131}
                  height={155}
                  unoptimized
                />
                <Image src={site.logoWordLight} alt="" width={467} height={151} unoptimized />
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
              {site.phones.map((phone) => (
                <li key={phone}>
                  <PhoneIcon className={styles.contactIcon} />
                  <a className="t-small" href={`tel:${phone.replace(/\s/g, "")}`}>
                    {phone}
                  </a>
                </li>
              ))}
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
                <p className="t-label">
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
              {socials.map((s) =>
                s.placeholder ? (
                  /* No account supplied yet, so this is not a link. */
                  <li key={s.label}>
                    <span
                      aria-disabled="true"
                      role="img"
                      aria-label={`${s.label} — account to be supplied`}
                      title="Account to be supplied by the school"
                    >
                      <SocialIcon name={s.icon} />
                    </span>
                  </li>
                ) : (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                      <SocialIcon name={s.icon} />
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </Appear>

      <div className={styles.baseline} aria-hidden="true" />
    </footer>
  );
}
