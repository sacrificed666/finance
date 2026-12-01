"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { useI18n } from "@/shared/i18n/useI18n";
import { groupOf } from "@/shared/lib/navigation";

import styles from "./PageHeader.module.scss";

interface PageHeaderProps {
  title: string;
  // A lime line above the title, such as the date; else the page's group
  eyebrow?: string;
  action?: ReactNode;
  // A menu of more actions, kept beside the title when the actions wrap under it
  menu?: ReactNode;
}

// The page's title with the line above it and its actions
const PageHeader = ({ title, eyebrow, action, menu }: PageHeaderProps) => {
  const pathname = usePathname();
  const { t } = useI18n();
  const group = groupOf(pathname);
  const top = eyebrow ?? (group ? t(group.title) : undefined);
  return (
    <header className={styles.header}>
      <div className={styles.titles}>
        {top && <p className={styles.eyebrow}>{top}</p>}
        <h1 className={styles.title}>{title}</h1>
      </div>
      {(action ?? menu) && (
        <div className={styles.end}>
          {action && <div className={styles.actions}>{action}</div>}
          {menu && <div className={styles.menu}>{menu}</div>}
        </div>
      )}
    </header>
  );
};

export default PageHeader;
