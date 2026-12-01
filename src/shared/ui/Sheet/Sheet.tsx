"use client";

import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { useScrollLock } from "@/shared/hooks/useScrollLock";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import { ghostDim, ghostOut } from "@/shared/lib/ghost";

import Icon from "../Icon/Icon";

import styles from "./Sheet.module.scss";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  onSubmit?: () => void;
  problem?: string | null;
  wide?: boolean;
  // A problem that is a state, such as nothing to change: shown at once
  eager?: boolean;
}

// Submits closer together than this count as one
const DOUBLE_SUBMIT_MS = 400;

const FIRST_FIELD = 'input:not([type="hidden"]):not([disabled]),textarea:not([disabled]),select:not([disabled])';

// Focuses the first field with a mouse, or the panel on touch so no keyboard opens
const focusStart = (dialog: HTMLDialogElement) => {
  const fine = window.matchMedia("(pointer: fine)").matches;
  const field = fine ? dialog.querySelector<HTMLElement>(FIRST_FIELD) : null;
  (field ?? dialog).focus();
};

// A text field to fix: one marked invalid, else the first field one types into
const TEXT_FIELD =
  'input:not([type="hidden"]):not([type="radio"]):not([type="checkbox"]):not([disabled]),textarea:not([disabled])';

// Takes the focus to the field a refused save asks to fix
const focusProblem = (dialog: HTMLDialogElement | null) => {
  const field =
    dialog?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? dialog?.querySelector<HTMLElement>(TEXT_FIELD);
  field?.focus();
};

// A native modal: a bottom sheet on phones, a card from tablets up, maybe a form
const Sheet = ({
  open,
  onClose,
  title,
  children,
  footer,
  onSubmit,
  problem,
  wide = false,
  eager = false,
}: SheetProps) => {
  const titleId = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const lastSubmit = useRef(0);
  const { t } = useI18n();
  // Whether a save was tried since the sheet opened
  const [tried, setTried] = useState(false);
  const [wasOpen, setWasOpen] = useState(open);
  // The problem of the form as it opened, which a blank form keeps quiet about
  const [first, setFirst] = useState(problem);
  // Opened again, the sheet starts quiet
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setTried(false);
      setFirst(problem);
    }
  }

  useScrollLock(open);

  // Escape asks to close; the dialog stays until the page closes it
  const cancel = useEffectEvent((event: Event) => {
    event.preventDefault();
    onClose();
  });

  // A press on the dim closes a dialog that is not a form
  const pressDim = useEffectEvent((event: MouseEvent) => {
    if (!onSubmit && event.target === ref.current) onClose();
  });

  // Opens the dialog in the top layer; closing, a copy of it leaves the way it came
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    const restoreTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();
    focusStart(dialog);
    return () => {
      if (dialog.open && dialog.childElementCount > 0) {
        // A dialog opened again at once, as a remount in development does, never left
        const reopened = () => dialog.isConnected && dialog.open;
        ghostDim(styles.ghostDim, reopened);
        ghostOut(dialog, styles.ghostPanel, reopened);
      }
      if (dialog.open) dialog.close();
      if (restoreTo?.isConnected) restoreTo.focus();
    };
  }, [open]);

  // Listens for Escape and presses on the dim
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.addEventListener("cancel", cancel);
    dialog.addEventListener("mousedown", pressDim);
    return () => {
      dialog.removeEventListener("cancel", cancel);
      dialog.removeEventListener("mousedown", pressDim);
    };
  }, []);

  // Submits once, even when Enter and a click arrive together
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    // A refused save names the problem and takes the focus to the field to fix
    if (problem) {
      focusProblem(ref.current);
      return;
    }
    const now = Date.now();
    if (now - lastSubmit.current < DOUBLE_SUBMIT_MS) return;
    lastSubmit.current = now;
    onSubmit?.();
  };
  // A problem shows after a save was tried, or once a change brought a new one
  const shown = eager || tried || !onSubmit || problem !== first ? problem : null;

  const body = (
    <>
      <div className={styles.content}>{children}</div>
      {(Boolean(footer) || Boolean(shown)) && (
        <div className={styles.footer}>
          {shown && (
            <p aria-live="polite" className={styles.problem}>
              {shown}
            </p>
          )}
          {footer && <div className={styles.actions}>{footer}</div>}
        </div>
      )}
    </>
  );

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      tabIndex={-1}
      className={cx(styles.sheet, wide ? styles.wide : styles.narrow)}
    >
      {open && (
        <>
          <div className={styles.header}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            <button type="button" onClick={onClose} aria-label={t("common.close")} className={styles.close}>
              <Icon name="close" size={15} strokeWidth={2.2} />
            </button>
          </div>
          {onSubmit ? (
            <form className={styles.body} onSubmit={submit} noValidate>
              {body}
            </form>
          ) : (
            <div className={styles.body}>{body}</div>
          )}
        </>
      )}
    </dialog>
  );
};

export default Sheet;
