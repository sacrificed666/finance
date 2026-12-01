import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { rect } from "@/test/geometry";
import { mediaQuery } from "@/test/media";
import { renderWithI18n } from "@/test/render";

import PopMenu, { PopMenuButton } from "./PopMenu";

// A toggle event as the browser sends it when a popover opens or closes
const toggle = (target: Element, newState: "open" | "closed") =>
  fireEvent(target, Object.assign(new Event("toggle"), { newState }));

describe("PopMenu", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("opens a list under its button, walks it with the arrows and closes on a choice", () => {
    const save = vi.fn<() => void>();
    renderWithI18n(
      <PopMenu label="More actions">
        <PopMenuButton icon="arrowDown" onClick={save}>
          Download
        </PopMenuButton>
        <PopMenuButton icon="trash" danger>
          Delete
        </PopMenuButton>
      </PopMenu>,
    );
    const button = screen.getByRole("button", { name: "More actions" });
    const list = document.getElementById(button.getAttribute("popovertarget") ?? "");
    if (!list) throw new Error("no list");
    vi.spyOn(button, "getBoundingClientRect").mockReturnValue(rect(900, 40, 36, 36));
    const hide = vi.fn<() => void>();
    Object.defineProperty(list, "hidePopover", { value: hide, configurable: true });
    // jsdom cannot show a popover: the list is shown as the browser would show it
    list.removeAttribute("popover");
    toggle(list, "open");
    expect(list.style.getPropertyValue("--menu-y")).toBe("82px");
    const download = screen.getByRole("button", { name: "Download" });
    const remove = screen.getByRole("button", { name: "Delete" });
    expect(download).toHaveFocus();
    fireEvent.keyDown(list, { key: "ArrowUp" });
    expect(remove).toHaveFocus();
    fireEvent.keyDown(list, { key: "ArrowDown" });
    expect(download).toHaveFocus();
    fireEvent.keyDown(list, { key: "Enter" });
    window.dispatchEvent(new Event("resize"));
    fireEvent.click(download);
    expect(save).toHaveBeenCalledOnce();
    expect(hide).toHaveBeenCalledOnce();
    toggle(list, "closed");
    fireEvent.click(remove);
    expect(hide).toHaveBeenCalledOnce();
  });

  it("leaves the placing of the sheet to the screen for a finger", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query) => mediaQuery(true, query));
    renderWithI18n(
      <PopMenu label="More actions" align="start">
        <PopMenuButton icon="plus">Goal</PopMenuButton>
      </PopMenu>,
    );
    const list = document.querySelector<HTMLElement>("[popover]");
    if (!list) throw new Error("no list");
    toggle(list, "open");
    expect(list.style.getPropertyValue("--menu-x")).toBe("");
  });
});
