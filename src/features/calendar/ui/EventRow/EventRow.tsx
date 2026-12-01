"use client";

import { KIND_COLOR, type DayEvent } from "@/features/calendar/model/monthEvents";
import IconDisc from "@/shared/ui/IconDisc/IconDisc";
import ItemRow from "@/shared/ui/ItemRow/ItemRow";
import Money from "@/shared/ui/Money/Money";

import styles from "./EventRow.module.scss";

interface EventRowProps {
  event: DayEvent;
  onOpen?: () => void;
}

// One event: its kind's dot, its emoji, its title and its amount
const EventRow = ({ event, onOpen }: EventRowProps) => {
  const counted = event.kind === "expense" || event.kind === "income";
  return (
    <ItemRow
      onPress={onOpen}
      mark={
        <>
          <span aria-hidden className={styles.dot} style={{ background: KIND_COLOR[event.kind] }} />
          <IconDisc size="md">{event.icon}</IconDisc>
        </>
      }
      title={event.title}
      meta={event.subtitle}
      value={
        event.amount !== undefined && event.currency ? (
          <Money
            amount={event.kind === "expense" ? -event.amount : event.amount}
            currency={event.currency}
            sign={counted}
            compact
          />
        ) : undefined
      }
      tone={event.kind === "expense" || event.kind === "income" ? event.kind : "muted"}
    />
  );
};

export default EventRow;
