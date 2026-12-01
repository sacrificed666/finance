"use client";

import { useStore } from "@/app/hooks";
import { monthTotals } from "@/features/data/model/finmath";
import { topPlaces } from "@/features/transactions/model/places";
import { useI18n } from "@/shared/i18n/useI18n";
import { formatMoney, formatPercent } from "@/shared/lib/money";
import Card from "@/shared/ui/Card/Card";
import ItemRow, { ItemList } from "@/shared/ui/ItemRow/ItemRow";

interface PlacesCardProps {
  month: string;
  chosen?: string;
  onChoose?: (name: string) => void;
}

// The month's costliest places by their notes; a tap finds them in the ledger
const PlacesCard = ({ month, chosen = "", onChoose }: PlacesCardProps) => {
  const { state } = useStore();
  const { t, tp } = useI18n();
  const base = state.settings.baseCurrency;
  const places = topPlaces(state, month);
  // The month's spending, for the share each place took of it
  const spent = monthTotals(state.transactions, month, state.settings).expense;
  const [first] = places;
  if (!first || places.length < 2) return null;
  return (
    <Card title={t("tx.places")} icon="tag">
      <ItemList>
        {places.map((place) => {
          const picked = chosen.trim().toLocaleLowerCase() === place.name.toLocaleLowerCase();
          return (
            <ItemRow
              key={place.key}
              onPress={onChoose ? () => onChoose(place.name) : undefined}
              pressed={onChoose ? picked : undefined}
              title={place.name}
              value={formatMoney(place.total, base, { compact: true })}
              meter={{ value: place.total, max: first.total, label: place.name, tone: "expense" }}
              detail={[
                tp("tx.places.times", place.count),
                place.count > 1
                  ? t("tx.places.each", { amount: formatMoney(place.total / place.count, base, { compact: true }) })
                  : null,
                spent > 0 ? t("tx.places.share", { pct: formatPercent((place.total / spent) * 100, 0) }) : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            />
          );
        })}
      </ItemList>
    </Card>
  );
};

export default PlacesCard;
