import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import SettingRow, { SettingRows } from "./SettingRow";

describe("SettingRow", () => {
  it("puts the name and hint beside the control, one row under another", () => {
    const { container } = render(
      <SettingRows className="extra">
        <SettingRow label="Theme" hint="How the app looks">
          <button type="button">Dark</button>
        </SettingRow>
        <SettingRow label="Language" picker wide>
          <button type="button">English</button>
        </SettingRow>
      </SettingRows>,
    );
    expect(container.firstElementChild).toHaveClass("extra");
    expect(screen.getByText("Theme")).toBeInTheDocument();
    expect(screen.getByText("How the app looks")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Dark" })).toBeInTheDocument();
    const rows = container.firstElementChild?.children;
    expect(rows).toHaveLength(2);
    expect(rows?.[1]?.className).toMatch(/wide/u);
    expect(screen.getByRole("button", { name: "English" }).parentElement?.className).toMatch(/picker/u);
  });
});
