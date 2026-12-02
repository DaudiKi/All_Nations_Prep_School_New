"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Drift from "@/components/motion/Drift";
import Button from "@/components/ui/Button";
import { PhoneIcon } from "@/components/ui/Icons";
import { FRAMER_EASE } from "@/components/motion/easing";
import { nav, site } from "@/data/site";
import styles from "./Header.module.css";

/**
 * Site header: announcement strip above a transparent nav bar.
 * On load the whole header drops in from -160px over one second.
 */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      className={styles.header}
      initial={{ opacity: 0.001, y: -160 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: FRAMER_EASE }}
    >
      <div className={styles.announce}>
        <div className={styles.announceInner}>
          <p className="t-announce">{site.announcement}</p>
          <a className={styles.announcePhone} href={`tel:${site.phone}`}>
            <PhoneIcon className={styles.phoneIcon} />
            <span className="t-label">{site.phone}</span>
          </a>
        </div>
      </div>

      <nav className={styles.nav} aria-label="Main">
        <div className={styles.navInner}>
          <Link className={styles.logo} href="/" aria-label={`${site.name} home`}>
            <Drift
              className={styles.logoMark}
              src={site.logoMark}
              to={{ rotate: 360 }}
              mode="loop"
            />
            <Image
              className={styles.wordmark}
              src={site.logoWord}
              alt={site.name}
              width={103}
              height={29}
              unoptimized
              priority
            />
          </Link>

          <div className={styles.links}>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`t-small ${styles.link}`}
                data-current={pathname === item.href ? "true" : "false"}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className={styles.cta}>
            <Button href="/contact" label="Book a Visit" />
          </div>

          <button
            className={styles.burger}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span data-open={open} />
            <span data-open={open} />
          </button>
        </div>
      </nav>

      <div className={styles.mobileMenu} id="mobile-menu" data-open={open}>
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`t-h5 ${styles.mobileLink}`}
            data-current={pathname === item.href ? "true" : "false"}
          >
            {item.label}
          </Link>
        ))}
        <Button href="/contact" label="Book a Visit" />
      </div>
    </motion.header>
  );
}
