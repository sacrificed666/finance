"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useSyncStatus } from "@/app/hooks";
import PaletteButton from "@/features/commands/ui/PaletteButton/PaletteButton";
import AmountsToggle from "@/features/settings/ui/AmountsToggle/AmountsToggle";
import { useI18n } from "@/shared/i18n/useI18n";
import { SETTINGS } from "@/shared/lib/navigation";
import Icon from "@/shared/ui/Icon/Icon";
import SyncDot from "@/widgets/SyncDot/SyncDot";

import styles from "./TopBar.module.scss";

// The glass capsule over the page: search, save, amounts, new entry, settings
const TopBar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { sync } = useSyncStatus();
  const { t } = useI18n();
  const settings = t(SETTINGS.label);
  return (
    <header className={styles.bar}>
      <PaletteButton className={styles.search} />
      <SyncDot sync={sync} />
      <AmountsToggle className={styles.round} />
      <button
        type="button"
        title={`${t("nav.newEntry")} · N`}
        aria-keyshortcuts="N"
        onClick={() => router.push(`${pathname}?add=expense`, { scroll: false })}
        className={styles.add}
      >
        <Icon name="plus" size={17} strokeWidth={2.6} />
        {t("nav.newEntry")}
      </button>
      <Link
        href={SETTINGS.href}
        aria-label={settings}
        title={settings}
        aria-current={pathname === SETTINGS.href ? "page" : undefined}
        className={styles.settings}
      >
        <Icon name="sliders" size={18} strokeWidth={2} />
      </Link>
    </header>
  );
};

export default TopBar;
