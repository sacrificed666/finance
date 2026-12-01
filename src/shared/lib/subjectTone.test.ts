import { describe, expect, it } from "vitest";

import { subjectTone } from "./subjectTone";

describe("subjectTone", () => {
  it("lights a subject in its series colour and leaves the rest to the accent", () => {
    expect(subjectTone("chart")).toEqual({ "--tone-rgb": "var(--series-1-rgb)" });
    expect(subjectTone("plus")).toBeUndefined();
    expect(subjectTone()).toBeUndefined();
  });
});
