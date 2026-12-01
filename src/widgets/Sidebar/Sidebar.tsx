"use client";

import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";

import { clearOutbox } from "@/features/data/model/outbox";
import { useAccountName } from "@/features/profile/model/useAccountName";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import { NAV, NAV_GROUPS, pageItem, PROFILE } from "@/shared/lib/navigation";
import GlidePill from "@/shared/ui/GlidePill/GlidePill";
import Icon from "@/shared/ui/Icon/Icon";
import Brand from "@/widgets/Brand/Brand";

import styles from "./Sidebar.module.scss";

// The glass panel on the left: the brand, the pages in groups and the account
const Sidebar = () => {
  const pathname = usePathname();
  const { t } = useI18n();
  const account = useAccountName();
  const open = pageItem(pathname);
  const onProfile = pathname === PROFILE.href;
  const who = [account?.name, account?.email].find(Boolean) ?? t("nav.account");
  // The capsule takes the open page's colour, and glides to the next one in it
  const tone: CSSProperties = { "--glide-tone": `var(--tone-${open?.tone ?? "dashboard"})` };
  return (
    <aside className={styles.sidebar} aria-label={t("nav.sidebar")}>
      <div className={styles.scroll}>
        <Brand className={styles.brand} />
        <nav className={styles.nav} aria-label={t("nav.pages")} style={tone}>
          <GlidePill group="side" className={styles.glide} />
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className={styles.group}>
              <p className={styles.groupTitle}>{t(group.title)}</p>
              <ul className={styles.list}>
                {group.items.map((item) => {
                  const current = pathname === item.href;
                  const label = t(item.label);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={current ? "page" : undefined}
                        data-label={label}
                        data-tone={item.tone}
                        className={cx(styles.link, current && styles.current)}
                      >
                        <Icon name={item.icon} size={19} strokeWidth={2} className={styles.icon} />
                        <span className={styles.linkText}>{label}</span>
                        <kbd className={styles.key} aria-hidden="true">
                          {String(NAV.indexOf(item) + 1)}
                        </kbd>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className={styles.foot}>
          <Link
            href={PROFILE.href}
            aria-current={onProfile ? "page" : undefined}
            data-label={who}
            className={cx(styles.user, onProfile && styles.userHere)}
          >
            <span className={styles.avatar} aria-hidden="true">
              {account?.name ? account.name.slice(0, 1).toUpperCase() : <Icon name="user" size={17} />}
            </span>
            <span className={styles.who}>
              <span className={styles.userName}>{who}</span>
              <span className={styles.userNote}>{t(PROFILE.label)}</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label={t("nav.signOut")}
            data-label={t("nav.signOut")}
            onClick={() => void clearOutbox().then(() => signOut({ redirectTo: "/login" }))}
            className={styles.signOut}
          >
            <Icon name="logout" size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
