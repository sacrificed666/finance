import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import ItemRow, { ItemList } from "./ItemRow";

describe("ItemRow", () => {
  it("lays out a still row with its mark, words, figure and the line under it", () => {
    render(
      <ItemList>
        <ItemRow
          mark={<span>🎬</span>}
          title="Video"
          badge={<span>Paused</span>}
          meta="every month"
          value="99 ₴"
          sub="a year 1,188 ₴"
          tone="expense"
          idle
        />
      </ItemList>,
    );
    const row = screen.getByRole("listitem");
    expect(row).toHaveTextContent("🎬VideoPausedevery month99 ₴a year 1,188 ₴");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByText("99 ₴").className).toMatch(/expense/u);
    expect(row.firstElementChild?.className).toMatch(/idle/u);
  });

  it("presses as a button that may be chosen, and goes as a link", async () => {
    const onPress = vi.fn<() => void>();
    const user = userEvent.setup();
    render(
      <ItemList>
        <ItemRow title="Silpo" onPress={onPress} pressed />
        <ItemRow title="Rent" href="/transactions" />
      </ItemList>,
    );
    await user.click(screen.getByRole("button", { name: /Silpo/u }));
    expect(onPress).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: /Silpo/u })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: /Rent/u })).toHaveAttribute("href", "/transactions");
  });

  it("puts a bar and its line under the words", () => {
    render(
      <ItemList>
        <ItemRow title="Food" meter={{ value: 30, max: 100, label: "Food spent" }} detail="3 left" />
      </ItemList>,
    );
    expect(screen.getByRole("meter", { name: "Food spent" })).toHaveAttribute("value", "30");
    expect(screen.getByText("3 left")).toBeInTheDocument();
  });
});
