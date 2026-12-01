import { act, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { openShortcuts } from "@/features/commands/model/palette";
import { renderWithI18n } from "@/test/render";

import ShortcutsSheet from "./ShortcutsSheet";

describe("ShortcutsSheet", () => {
  it("lists the keys once asked and closes again", async () => {
    const { user } = renderWithI18n(<ShortcutsSheet />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    act(() => {
      openShortcuts();
    });
    expect(screen.getByRole("dialog", { name: "Keyboard shortcuts" })).toBeInTheDocument();
    expect(screen.getByText("Add an expense")).toBeInTheDocument();
    expect(screen.getAllByText("K")).not.toHaveLength(0);
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
