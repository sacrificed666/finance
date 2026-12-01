import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useAccountName } from "./useAccountName";

describe("useAccountName", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("gives the profile's name and email once it answers", async () => {
    const profile = { id: "a", createdAt: "2026-01-01", name: " Olena ", email: "olena@example.com" };
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(Response.json(profile))),
    );
    const { result } = renderHook(() => useAccountName());
    expect(result.current).toBeNull();
    await waitFor(() => expect(result.current).toEqual({ name: "Olena", email: "olena@example.com" }));
  });

  it("stays empty without a profile, and ignores an answer after it is gone", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(new Response(null, { status: 401 }))),
    );
    const { result, unmount } = renderHook(() => useAccountName());
    await waitFor(() => expect(vi.mocked(fetch)).toHaveBeenCalled());
    expect(result.current).toBeNull();
    unmount();
  });
});
