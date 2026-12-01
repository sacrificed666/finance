"use client";

import { useId, useLayoutEffect, useRef } from "react";

import { cx } from "@/shared/lib/cx";

import styles from "./SegmentedControl.module.scss";

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  title?: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  fit?: boolean;
  label?: string;
  className?: string;
}

// Equal segments while every word fits; else each as wide as its word
const useTightTrack = (index: number) => {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const element = track.current;
    if (!element || typeof ResizeObserver !== "function") return;
    // Tries equal segments, sizes them by their words if one is cut, sets the thumb
    const fit = () => {
      delete element.dataset.tight;
      const texts = [...element.querySelectorAll<HTMLElement>(`.${styles.text}`)];
      if (texts.some((text) => text.scrollWidth > text.clientWidth + 1)) element.dataset.tight = "";
      const chosen = element.querySelectorAll<HTMLElement>("label")[index];
      if (!thumb.current || !chosen || chosen.offsetWidth === 0) return;
      thumb.current.style.left = `${String(chosen.offsetLeft)}px`;
      thumb.current.style.width = `${String(chosen.offsetWidth)}px`;
    };
    const sizes = new ResizeObserver(fit);
    sizes.observe(element);
    const words = new MutationObserver(fit);
    words.observe(element, { subtree: true, characterData: true, childList: true });
    fit();
    if ("fonts" in document) void document.fonts.ready.then(fit);
    return () => {
      sizes.disconnect();
      words.disconnect();
    };
  }, [index]);
  return { track, thumb };
};

// Equal segments, a sliding thumb: across a form, or fit to its words
const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  size = "md",
  fit = size === "sm",
  label,
  className,
}: SegmentedControlProps<T>) => {
  const name = useId();
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const { track, thumb } = useTightTrack(index);
  const pad = size === "sm" ? "0.1875rem" : "0.25rem";
  const count = String(options.length);
  return (
    <fieldset className={cx(styles.group, className)}>
      {label && <legend className={styles.hidden}>{label}</legend>}
      <div ref={track} style={{ "--count": count }} className={cx(styles.track, styles[size], fit && styles.fit)}>
        <span
          ref={thumb}
          aria-hidden
          className={styles.thumb}
          style={{
            width: `calc((100% - ${pad} * 2) / ${count})`,
            left: `calc(${pad} + ${String(index)} * (100% - ${pad} * 2) / ${count})`,
          }}
        />
        {options.map((option) => {
          const active = option.value === value;
          return (
            <label key={option.value} title={option.title} className={cx(styles.segment, active && styles.active)}>
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={active}
                aria-label={option.title}
                onChange={() => onChange(option.value)}
                className={styles.hidden}
              />
              <span className={styles.text}>{option.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};

export default SegmentedControl;
