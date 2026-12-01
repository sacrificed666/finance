import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithStore } from "@/test/render";

import CalendarFeedCard from "./CalendarFeedCard";

describe("CalendarFeedCard", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("turns the calendar link on with its switch, shows it, renews it and turns it off", async () => {
    const fetchMock = vi.fn<(url: string) => Promise<Response>>((url) =>
      Promise.resolve(Response.json({ path: `/api/calendar/u1/token-${url.split("=")[1] ?? ""}.ics` })),
    );
    vi.stubGlobal("fetch", fetchMock);
    const { user, probe } = renderWithStore(<CalendarFeedCard />);
    const link = screen.getByRole("switch", { name: "Calendar link" });
    expect(link).not.toBeChecked();
    await user.click(link);
    expect(probe.state.settings.calendar).toEqual({ feed: 1, on: true });
    expect(await screen.findByDisplayValue(/\/api\/calendar\/u1\/token-1\.ics$/u)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open in Calendar" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^webcal:\/\/.+token-1\.ics$/u),
    );
    await user.click(screen.getByRole("button", { name: "New link" }));
    expect(probe.state.settings.calendar).toEqual({ feed: 2, on: true });
    expect(await screen.findByDisplayValue(/token-2\.ics$/u)).toBeInTheDocument();
    await user.click(screen.getByRole("switch", { name: "Calendar link" }));
    expect(probe.state.settings.calendar).toEqual({ feed: 2, on: false });
    expect(screen.queryByRole("button", { name: "New link" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("switch", { name: "Calendar link" }));
    expect(probe.state.settings.calendar).toEqual({ feed: 3, on: true });
  });
});
