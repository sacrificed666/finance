import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithStore } from "@/test/render";

import Sidebar from "./Sidebar";

const nav = vi.hoisted(() => ({ pathname: "/reports" }));
const auth = vi.hoisted(() => ({ signOut: vi.fn<(options: unknown) => Promise<void>>(() => Promise.resolve()) }));

vi.mock("next/navigation", () => ({ usePathname: () => nav.pathname }));
vi.mock("next-auth/react", () => ({ signOut: auth.signOut }));
vi.mock("@/features/data/model/outbox", () => ({ clearOutbox: () => Promise.resolve() }));

describe("Sidebar", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    auth.signOut.mockClear();
  });

  it("lists the pages in groups with their keys and marks the open one", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(new Response(null, { status: 401 }))),
    );
    renderWithStore(<Sidebar />);
    expect(screen.getByRole("complementary", { name: "Side panel" })).toBeInTheDocument();
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Wealth")).toBeInTheDocument();
    const reports = screen.getByRole("link", { name: /Reports/u });
    expect(reports).toHaveAttribute("aria-current", "page");
    expect(reports).toHaveTextContent("3");
    expect(screen.getByRole("link", { name: /Expenses/u })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: /Your account/u })).toHaveAttribute("href", "/profile");
  });

  it("names the account from its profile and signs out", async () => {
    nav.pathname = "/profile";
    const profile = { id: "a", createdAt: "2026-01-01", name: "Olena Koval", email: "olena@example.com" };
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(Response.json(profile))),
    );
    const { user } = renderWithStore(<Sidebar />);
    const card = await screen.findByRole("link", { name: /Olena Koval/u });
    expect(card).toHaveAttribute("aria-current", "page");
    expect(card).toHaveTextContent("O");
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await vi.waitFor(() => expect(auth.signOut).toHaveBeenCalledWith({ redirectTo: "/login" }));
  });
});
