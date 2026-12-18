
import { beforeEach, describe, expect, it } from "vitest";
import { useThemeStore } from "./themeStore";

describe("themeStore", () => {
    beforeEach(() => {
        useThemeStore.setState({ theme: "dark" });
    });

    it("should use dark mode by default", () => {
        expect(useThemeStore.getState().theme).toBe("dark");
    });

    it("should toggle from dark to light", () => {
        useThemeStore.getState().toggleTheme();

        expect(useThemeStore.getState().theme).toBe("light");
    });

    it("should toggle from light to dark", () => {
        useThemeStore.setState({ theme: "light" });
        useThemeStore.getState().toggleTheme();

        expect(useThemeStore.getState().theme).toBe("dark");
    });
});
