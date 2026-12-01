"use client";

import { type ComponentProps, type ReactNode, useEffect, useId, useRef } from "react";

import { cx } from "@/shared/lib/cx";

import Icon from "../Icon/Icon";
import type { IconName } from "../Icon/icons";

import styles from "./PopMenu.module.scss";

interface PopMenuProps {
  // The button's name for screen readers and its tip under a mouse
  label: string;
  icon?: IconName;
  // Words beside the icon; without them the button is a round icon
  text?: string;
  // Which edge of the button the list lines up with
  align?: "start" | "end";
  // A list of longer rows, such as months with their figures
  wide?: boolean;
  className?: string;
  children: ReactNode;
}

// The gap between the button and its list, and the window's edge
const GAP = 6;
const EDGE = 8;

// Places an open list under its button inside the window; a finger gets a sheet
const place = (menu: HTMLElement, button: HTMLElement, align: "start" | "end") => {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const rect = button.getBoundingClientRect();
  const width = menu.offsetWidth;
  const wanted = align === "end" ? rect.right - width : rect.left;
  const left = Math.max(EDGE, Math.min(wanted, window.innerWidth - width - EDGE));
  const below = rect.bottom + GAP;
  const fits = below + menu.offsetHeight <= window.innerHeight - EDGE;
  const top = fits ? below : Math.max(EDGE, rect.top - menu.offsetHeight - GAP);
  menu.style.setProperty("--menu-x", `${String(Math.round(left))}px`);
  menu.style.setProperty("--menu-y", `${String(Math.round(top))}px`);
};

// The items of an open list, in their order
const itemsOf = (menu: HTMLElement) => [...menu.querySelectorAll<HTMLElement>("[data-menu-item]")];

// A button that opens a short list: three dots for other actions, or words
const PopMenu = ({ label, icon = "more", text, align = "end", wide = false, className, children }: PopMenuProps) => {
  const menuId = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Places the list, walks it with the arrows and closes it on a choice
  useEffect(() => {
    const list = menu.current;
    const opener = button.current;
    if (!list || !opener) return;
    let open = false;
    // Places the list again while the window moves under it
    const follow = () => {
      if (open) place(list, opener, align);
    };
    // Places the list and moves the focus to its first item as it opens
    const toggled = (event: Event) => {
      open = "newState" in event && event.newState === "open";
      if (!open) return;
      place(list, opener, align);
      const items = itemsOf(list);
      const chosen = items.find((item) => item.getAttribute("aria-current") === "true") ?? items[0];
      chosen?.focus({ preventScroll: true });
      chosen?.scrollIntoView({ block: "nearest" });
    };
    // The arrows move between the items, round and round
    const keys = (event: KeyboardEvent) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const all = itemsOf(list);
      const at = all.findIndex((item) => item === document.activeElement);
      all[(at + (event.key === "ArrowDown" ? 1 : -1) + all.length) % all.length]?.focus();
    };
    // A chosen item closes the list
    const chosen = (event: MouseEvent) => {
      const item = event.target instanceof Element ? event.target.closest("[data-menu-item]") : null;
      if (item && open) list.hidePopover();
    };
    list.addEventListener("toggle", toggled);
    list.addEventListener("keydown", keys);
    list.addEventListener("click", chosen);
    window.addEventListener("resize", follow);
    window.addEventListener("scroll", follow, true);
    return () => {
      list.removeEventListener("toggle", toggled);
      list.removeEventListener("keydown", keys);
      list.removeEventListener("click", chosen);
      window.removeEventListener("resize", follow);
      window.removeEventListener("scroll", follow, true);
    };
  }, [align]);

  return (
    <>
      <button
        ref={button}
        type="button"
        popoverTarget={menuId}
        aria-label={text ? undefined : label}
        title={label}
        className={cx(styles.button, text ? styles.withText : styles.round, className)}
      >
        <Icon name={icon} size={text ? 15 : 18} strokeWidth={text ? 2 : 2.6} />
        {text && <span className={styles.words}>{text}</span>}
        {text && <Icon name="chevronDown" size={14} strokeWidth={2.2} className={styles.chevron} />}
      </button>
      <div ref={menu} id={menuId} popover="auto" className={cx(styles.menu, wide && styles.wide)}>
        {children}
      </div>
    </>
  );
};

interface PopMenuButtonProps extends Omit<ComponentProps<"button">, "children" | "type"> {
  icon: IconName;
  // A step that cannot be undone, in red
  danger?: boolean;
  // What stands at the end of the row, such as a figure
  trailing?: ReactNode;
  children: ReactNode;
}

// One action in the list: its icon and words, red for a step that cannot be undone
export const PopMenuButton = ({ icon, danger = false, trailing, children, className, ...rest }: PopMenuButtonProps) => (
  <button {...rest} type="button" data-menu-item="" className={cx(styles.item, danger && styles.danger, className)}>
    <Icon name={icon} size={16} />
    <span className={styles.text}>{children}</span>
    {trailing !== undefined && <span className={styles.trailing}>{trailing}</span>}
  </button>
);

export default PopMenu;
