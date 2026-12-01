import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { OPEN_EVENT } from "@/features/commands/model/palette";
import { renderWithStore } from "@/test/render";

import TopBar from "./TopBar";

const push = vi.fn<(href: string) => void>();

vi.mock("next/navigation", () => ({
  usePathname: () => "/settings",
  useRouter: () => ({ push }),
}));

describe("TopBar", () => {
  const opened = vi.fn<() => void>();

  afterEach(() => {
    window.removeEventListener(OPEN_EVENT, opened);
    opened.mockReset();
    push.mockReset();
  });

  it("opens the palette, starts a new entry and marks the open settings", async () => {
    window.addEventListener(OPEN_EVENT, opened);
    const { user } = renderWithStore(<TopBar />, { sync: { sync: "error" } });
    expect(screen.getByText("Not saved")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Search/u }));
    expect(opened).toHaveBeenCalledOnce();
    await user.click(screen.getByRole("button", { name: "New entry" }));
    expect(push).toHaveBeenCalledWith("/settings?add=expense", { scroll: false });
    expect(screen.getByRole("link", { name: "Settings" })).toHaveAttribute("aria-current", "page");
  });
});
