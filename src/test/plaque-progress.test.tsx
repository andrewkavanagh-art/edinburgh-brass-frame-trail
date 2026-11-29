import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Index } from "@/routes/index";
import { redTrail } from "@/data/red-trail";

vi.mock("@/components/trail-map", () => ({ default: () => null }));
beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("Red Trail progress stays unchanged", () => {
  it("keeps the ten stops in their original order", () => {
    expect(redTrail.map((s) => s.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(redTrail[0]?.title).toBe("The North Bridge");
    expect(redTrail[9]?.title).toBe("St Mary's Cathedral from Grosvenor Crescent");
  });

  it("stamps one plaque and saves it under the existing trail key", async () => {
    render(<Index />);
    fireEvent.click(screen.getByRole("button", { name: "STAMP: PLAQUE FOUND" }));
    await waitFor(() => expect(JSON.parse(localStorage.getItem("plaque-hunt:red") || "[]")).toEqual([1]));
  });

  it("undo removes the stamp without changing other saved plaques", async () => {
    localStorage.setItem("plaque-hunt:red", "[1,3]");
    render(<Index />);
    fireEvent.click(await screen.findByRole("button", { name: "STAMPED ✓ — UNDO" }));
    await waitFor(() => expect(JSON.parse(localStorage.getItem("plaque-hunt:red") || "[]")).toEqual([3]));
  });

  it("only exposes completion after all ten plaques are found", async () => {
    localStorage.setItem("plaque-hunt:red", "[1,2,3,4,5,6,7,8,9]");
    render(<Index />);
    expect(screen.queryByRole("region", { name: "Trail complete" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /St Mary's Cathedral from Grosvenor Crescent/ }));
    fireEvent.click(await screen.findByRole("button", { name: "STAMP: PLAQUE FOUND" }));
    await waitFor(() => expect(JSON.parse(localStorage.getItem("plaque-hunt:red") || "[]")).toEqual([1,2,3,4,5,6,7,8,9,10]));
    expect(await screen.findByRole("region", { name: "Trail complete" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "STAMPED ✓ — UNDO" }));
    await waitFor(() => expect(screen.queryByRole("region", { name: "Trail complete" })).toBeNull());
  });
});