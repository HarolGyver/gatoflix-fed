import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useScroll } from "@/app/hooks/useScroll";

describe("useScroll", () => {
  it("should respond to scroll events", () => {
    const { result } = renderHook(() => useScroll());

    act(() => {
      Object.defineProperty(window, "scrollY", {
        value: 100,
        writable: true,
        configurable: true,
      });
      window.dispatchEvent(new Event("scroll"));
    });

    expect(result.current).toBe(true);

    act(() => {
      Object.defineProperty(window, "scrollY", {
        value: 0,
        writable: true,
        configurable: true,
      });
      window.dispatchEvent(new Event("scroll"));
    });

    expect(result.current).toBe(false);
  });
});
