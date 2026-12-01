import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import SwapText from "./SwapText";

describe("SwapText", () => {
  it("names a button by the shown word while every word keeps its room", () => {
    render(
      <button type="button">
        <SwapText words={["Copy", "Copied"]} shown={1} />
      </button>,
    );
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(screen.getByText("Copy")).toHaveAttribute("aria-hidden", "true");
  });
});
