import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/test/render";

import PageHeader from "./PageHeader";

const nav = vi.hoisted(() => ({ pathname: "/accounts" }));

vi.mock("next/navigation", () => ({ usePathname: () => nav.pathname }));

describe("PageHeader", () => {
  it("names the page in its only top-level heading, under its own line", () => {
    renderWithI18n(<PageHeader title="Accounts" eyebrow="Tuesday" action={<button type="button">Add</button>} />);
    expect(screen.getByRole("heading", { level: 1, name: "Accounts" })).toBeInTheDocument();
    expect(screen.getByText("Tuesday")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
  });

  it("names the page's group above the title when no line is given", () => {
    renderWithI18n(<PageHeader title="Accounts" />);
    expect(screen.getByText("Wealth")).toBeInTheDocument();
  });

  it("leaves the line out on a page outside the groups", () => {
    nav.pathname = "/settings";
    const { container } = renderWithI18n(<PageHeader title="Settings" />);
    expect(container.querySelectorAll("p")).toHaveLength(0);
  });

  it("ends the header with the menu, after the actions", () => {
    renderWithI18n(
      <PageHeader
        title="Reports"
        action={<button type="button">Month</button>}
        menu={<button type="button">More</button>}
      />,
    );
    const [action, menu] = screen.getAllByRole("button");
    expect(action).toHaveAccessibleName("Month");
    expect(menu).toHaveAccessibleName("More");
    expect(menu?.parentElement?.previousElementSibling).toContainElement(action ?? null);
  });
});
