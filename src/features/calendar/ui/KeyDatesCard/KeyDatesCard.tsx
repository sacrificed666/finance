"use client";

import type { DayEvent } from "@/features/calendar/model/monthEvents";
import EventRow from "@/features/calendar/ui/EventRow/EventRow";
import { useI18n } from "@/shared/i18n/useI18n";
import { formatDateShort, formatRelativeDay, todayISO } from "@/shared/lib/date";
import Card from "@/shared/ui/Card/Card";
import { ItemList } from "@/shared/ui/ItemRow/ItemRow";

interface KeyDatesCardProps {
  dates: DayEvent[];
  onPick: (date: string) => void;
}

// The month's deadlines, maturities, loans and wishes; a tap opens the day
const KeyDatesCard = ({ dates, onPick }: KeyDatesCardProps) => {
  const { t } = useI18n();
  const today = todayISO();
  if (dates.length === 0) return null;
  return (
    <Card title={t("calendar.keyDates")} icon="target">
      <ItemList>
        {dates.map((event) => (
          <EventRow
            key={event.id}
            event={{
              ...event,
              subtitle: [formatDateShort(event.date), formatRelativeDay(event.date, today), event.subtitle]
                .filter(Boolean)
                .join(" · "),
            }}
            onOpen={() => onPick(event.date)}
          />
        ))}
      </ItemList>
    </Card>
  );
};

export default KeyDatesCard;
