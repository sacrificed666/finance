"use client";

import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { clearOutbox } from "@/features/data/model/outbox";
import { useI18n } from "@/shared/i18n/useI18n";
import { MORE } from "@/shared/lib/navigation";
import Button from "@/shared/ui/Button/Button";
import Icon from "@/shared/ui/Icon/Icon";
import Sheet from "@/shared/ui/Sheet/Sheet";
import ToneMark from "@/shared/ui/ToneMark/ToneMark";

import styles from "./TabBar.module.scss";

interface MoreSheetProps {
  onClose: () => void;
}

// The pages without a tab as a grid, and the way out; a choice closes it
const MoreSheet = ({ onClose }: MoreSheetProps) => {
  const pathname = usePathname();
  const { t } = useI18n();
  return (
    <Sheet open onClose={onClose} title={t("nav.more")}>
      <ul className={styles.pages}>
        {MORE.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={onClose}
              className={styles.page}
            >
              <ToneMark icon={item.icon} tone={item.tone} size="lg" />
              <span className={styles.pageName}>{t(item.label)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Button
        variant="danger"
        className={styles.signOut}
        onClick={() => void clearOutbox().then(() => signOut({ redirectTo: "/login" }))}
      >
        <Icon name="logout" size={16} />
        {t("nav.signOut")}
      </Button>
    </Sheet>
  );
};

export default MoreSheet;
