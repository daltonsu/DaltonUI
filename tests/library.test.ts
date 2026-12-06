import { createElement, useContext } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ConfigProvider } from "antd";
import {
  Button,
  DateTimeRangePicker,
  DaltUIProvider,
  createDaltTheme,
  createThemeVariables,
  defaultPreferences,
  normalizePreferences,
} from "../src/lib/index";

describe("library consumer contract", () => {
  it("normalizes missing or invalid preferences before creating a theme", () => {
    expect(createDaltTheme().token?.colorPrimary).toBe("#97afd0");
    const normalized = normalizePreferences({ themeId: "missing", radius: 99 });
    expect(normalized).toEqual(defaultPreferences);
    const dark = createDaltTheme({ themeId: "blue-dark", reduceMotion: true });
    expect(dark.token?.colorBgContainer).toBe("#2a333d");
    expect(dark.token?.motionDurationMid).toBe("0s");
  });

  it("renders on the server and merges tokens and individual component overrides", () => {
    let configured: unknown;
    function Probe() {
      configured = useContext(ConfigProvider.ConfigContext).theme;
      return createElement(Button, null, "Save");
    }
    const html = renderToStaticMarkup(
      createElement(DaltUIProvider, {
        preferences: { themeId: "clay" },
        theme: {
          token: { colorPrimary: "#123456" },
          components: { Button: { borderRadius: 20 } },
        },
        children: createElement(Probe),
      }),
    );
    expect(configured).toMatchObject({
      components: {
        Button: { primaryShadow: "none", borderRadius: 20 },
        Table: { cellPaddingBlock: 14 },
      },
    });
    expect(html).toContain("--theme-primary:#123456");
    expect(html).toContain("Save");
    expect(globalThis).not.toHaveProperty("document");
  });

  it("keeps sibling providers independent and passes date preferences to the custom picker", () => {
    const picker = createElement(DateTimeRangePicker, {
      value: { from: "2026-12-06T09:00", to: "2026-12-07T10:00" },
      onChange() {},
    });
    const light = renderToStaticMarkup(
      createElement(DaltUIProvider, {
        preferences: { themeId: "forest", dateFormat: "YYYY/MM/DD" },
        children: picker,
      }),
    );
    const dark = renderToStaticMarkup(
      createElement(DaltUIProvider, {
        preferences: { themeId: "blue-dark", dateFormat: "MM/DD/YYYY" },
        children: picker,
      }),
    );
    expect(light).toContain("--theme-primary:#2c6a4b");
    expect(light).toContain("2026/12/06");
    expect(dark).toContain("--theme-primary:#8398b4");
    expect(dark).toContain("12/06/2026");
  });

  it("keeps custom-control variables consistent with consumer token overrides", () => {
    const variables = createThemeVariables(defaultPreferences, {
      token: {
        colorPrimary: "#123456",
        borderRadius: 16,
        colorText: "#112233",
      },
    });
    expect(variables["--theme-primary"]).toBe("#123456");
    expect(variables["--control-radius"]).toBe("16px");
    expect(variables["--ui-text"]).toBe("#112233");
  });
});
