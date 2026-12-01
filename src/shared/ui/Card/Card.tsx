import type { ReactNode } from "react";

import { cx } from "@/shared/lib/cx";
import { subjectTone } from "@/shared/lib/subjectTone";

import type { IconName } from "../Icon/icons";
import SubjectMark from "../SubjectMark/SubjectMark";

import styles from "./Card.module.scss";

interface CardProps {
  id?: string;
  title?: string;
  // A short figure or state on the title's line, such as a count or a period
  note?: ReactNode;
  icon?: IconName;
  action?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  glow?: boolean;
  className?: string;
}

// A glass card: icon, title and note on one line, an action, content, footer
const Card = ({ id, title, note, icon, action, children, footer, glow = false, className }: CardProps) => {
  const hasHead = Boolean(title) || Boolean(action) || Boolean(icon);
  return (
    <section id={id} data-tile="" style={subjectTone(icon)} className={cx(styles.card, glow && styles.glow, className)}>
      {hasHead && (
        <div className={styles.head}>
          <div className={styles.headLine}>
            <div className={styles.heading}>
              {icon && <SubjectMark icon={icon} />}
              {title && <h2 className={styles.title}>{title}</h2>}
            </div>
            {Boolean(note) && <p className={styles.note}>{note}</p>}
            {action && <div className={styles.action}>{action}</div>}
          </div>
        </div>
      )}
      {children}
      {footer && <div className={styles.footer}>{footer}</div>}
    </section>
  );
};

export default Card;
