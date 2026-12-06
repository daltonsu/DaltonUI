import { theme as antTheme, type ThemeConfig } from "antd";
import { dateFormats, weekStartOptions, type DateFormat } from "./date.js";
export const themePresets = [
  {
    id: "clay",
    mode: "light",
    name: "陶土橙",
    description: "温暖、沉静，原来的 Dalton 风格。",
    primary: "#b64c32",
    navigation: "#203c33",
    navigationSelected: "#365448",
    navigationAccent: "#d99670",
    selected: "#e9f0eb",
    chartColors: [
      "#b66a4d",
      "#315e49",
      "#b59b62",
      "#8e789e",
      "#9baf9c",
      "#ccaaa0",
    ],
  },
  {
    id: "forest",
    mode: "light",
    name: "森林绿",
    description: "自然、克制，让内容成为焦点。",
    primary: "#2c6a4b",
    navigation: "#1f3930",
    navigationSelected: "#365b47",
    navigationAccent: "#b0c997",
    selected: "#eaf3ec",
    chartColors: [
      "#2c6a4b",
      "#76945d",
      "#b59b62",
      "#5d8b85",
      "#a8bc99",
      "#c4b692",
    ],
  },
  {
    id: "blue",
    mode: "light",
    name: "静谧蓝",
    description: "清晰、专注，适合日常工作。",
    primary: "#315db6",
    navigation: "#223650",
    navigationSelected: "#344f75",
    navigationAccent: "#a9c2f4",
    selected: "#eaf0fc",
    chartColors: [
      "#315db6",
      "#3f829e",
      "#9b87b8",
      "#6e9db4",
      "#a6b9dd",
      "#b4c9d3",
    ],
  },
  {
    id: "violet",
    mode: "light",
    name: "暮色紫",
    description: "柔和、细腻，带一点不同。",
    primary: "#7554a3",
    navigation: "#352c45",
    navigationSelected: "#514263",
    navigationAccent: "#cbb8ed",
    selected: "#f1ecf8",
    chartColors: [
      "#7554a3",
      "#54779c",
      "#b88ca7",
      "#9b8860",
      "#b5a4cb",
      "#a8bcc8",
    ],
  },
  {
    id: "clay-dark",
    mode: "dark",
    name: "暗夜橙",
    description: "Soft dark 灰底配柔和陶土橙，温暖而舒缓。",
    primary: "#cf9b83",
    navigation: "#252d36",
    navigationSelected: "#423b39",
    navigationAccent: "#d6ab95",
    selected: "#3c3633",
    chartColors: [
      "#cf9b83",
      "#8fae9e",
      "#b7aa86",
      "#ac9cbe",
      "#91a69d",
      "#b7a19a",
    ],
  },
  {
    id: "forest-dark",
    mode: "dark",
    name: "暗夜绿",
    description: "Soft dark 灰底配低饱和森林绿，自然而安静。",
    primary: "#91b49d",
    navigation: "#252d36",
    navigationSelected: "#35433e",
    navigationAccent: "#a7c2b0",
    selected: "#303c38",
    chartColors: [
      "#91b49d",
      "#b1bd99",
      "#c3b18c",
      "#8eafa9",
      "#a2b6a9",
      "#b5a79b",
    ],
  },
  {
    id: "blue-dark",
    mode: "dark",
    name: "暗夜蓝",
    description: "Soft dark 灰底配雾感蓝色，让内容保持清晰。",
    primary: "#97afd0",
    navigation: "#252d36",
    navigationSelected: "#364352",
    navigationAccent: "#adc0da",
    selected: "#303c4c",
    chartColors: [
      "#97afd0",
      "#8dabb6",
      "#ab9dba",
      "#9bb4c2",
      "#aab8ce",
      "#a4b4bb",
    ],
  },
  {
    id: "violet-dark",
    mode: "dark",
    name: "暗夜紫",
    description: "Soft dark 灰底配柔和灰紫色，细腻而克制。",
    primary: "#b0a0ca",
    navigation: "#252d36",
    navigationSelected: "#403c4e",
    navigationAccent: "#c0b0d6",
    selected: "#3a3546",
    chartColors: [
      "#b0a0ca",
      "#94adc5",
      "#c0a0b2",
      "#b7ac91",
      "#b9aecb",
      "#9eb7bc",
    ],
  },
] as const;
export const appearancePalettes = {
  light: {
    layout: "#f6f5f1",
    canvas: "#fcfcfa",
    surface: "#ffffff",
    elevated: "#ffffff",
    subtle: "#f8f9f6",
    backdrop: "#e4e8df",
    text: "#25352f",
    secondary: "#617069",
    muted: "#849181",
    border: "#e4e7e0",
    borderStrong: "#cbd2ca",
    onAccent: "#ffffff",
    success: "#2c6a4b",
    successBg: "#eaf3ec",
    successBorder: "#c6decd",
    warning: "#91600e",
    warningBg: "#fcf3df",
    warningBorder: "#e4d4ac",
    error: "#b43c3c",
    errorBg: "#fcecec",
    errorBorder: "#efc4c4",
    info: "#6a5686",
    infoBg: "#f0ebf6",
    infoBorder: "#d7c9e6",
  },
  dark: {
    layout: "#212830",
    canvas: "#252d36",
    surface: "#2a333d",
    elevated: "#303a46",
    subtle: "#28313a",
    backdrop: "#1e252d",
    text: "#c8d0da",
    secondary: "#a7b2bf",
    muted: "#98a4b3",
    border: "#3c4652",
    borderStrong: "#536170",
    onAccent: "#212830",
    success: "#95bda6",
    successBg: "#2c3c36",
    successBorder: "#466052",
    warning: "#cbb58b",
    warningBg: "#3e382d",
    warningBorder: "#655b43",
    error: "#d5a09c",
    errorBg: "#403237",
    errorBorder: "#655057",
    info: "#b3a5cd",
    infoBg: "#383444",
    infoBorder: "#574e68",
  },
} as const;
export type ThemeId = (typeof themePresets)[number]["id"];
export type CornerRadius = 2 | 6 | 12;
export interface Preferences {
  themeId: ThemeId;
  radius: CornerRadius;
  reduceMotion: boolean;
  weekStartsOn: (typeof weekStartOptions)[number];
  dateFormat: DateFormat;
}
export const defaultPreferences: Preferences = {
  themeId: "blue-dark",
  radius: 6,
  reduceMotion: false,
  weekStartsOn: 1,
  dateFormat: "YYYY/MM/DD",
};
export function normalizePreferences(value: unknown): Preferences {
  const saved =
    value && typeof value === "object" ? (value as Partial<Preferences>) : {};
  return {
    themeId: themePresets.some((preset) => preset.id === saved.themeId)
      ? saved.themeId!
      : defaultPreferences.themeId,
    radius: [2, 6, 12].includes(saved.radius as number)
      ? saved.radius!
      : defaultPreferences.radius,
    reduceMotion: saved.reduceMotion === true,
    weekStartsOn:
      weekStartOptions.find((day) => day === saved.weekStartsOn) ??
      defaultPreferences.weekStartsOn,
    dateFormat:
      dateFormats.find((format) => format === saved.dateFormat) ??
      defaultPreferences.dateFormat,
  };
}
export const palette = {
  clay: "#b64c32",
  forest: "#203c33",
  background: "#f6f5f1",
  border: "#e4e7e0",
  text: "#25352f",
  secondary: "#617069",
};
export const theme: ThemeConfig = {
  token: {
    colorPrimary: palette.clay,
    colorSuccess: "#2c6a4b",
    colorWarning: "#91600e",
    colorError: "#b43c3c",
    colorInfo: "#6a5686",
    colorSuccessBg: "#eaf3ec",
    colorSuccessBorder: "#c6decd",
    colorWarningBg: "#fcf3df",
    colorWarningBorder: "#e4d4ac",
    colorErrorBg: "#fcecec",
    colorErrorBorder: "#efc4c4",
    colorInfoBg: "#f0ebf6",
    colorInfoBorder: "#d7c9e6",
    colorText: palette.text,
    colorTextSecondary: palette.secondary,
    colorBgLayout: palette.background,
    colorBorder: "#cbd2ca",
    colorBorderSecondary: palette.border,
    borderRadius: 6,
    fontSize: 14,
    controlHeight: 32,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
  },
  components: {
    Button: { primaryShadow: "none" },
    Menu: {
      itemSelectedBg: "#e9f0eb",
      itemSelectedColor: palette.forest,
      itemBorderRadius: 6,
      darkItemBg: palette.forest,
      darkSubMenuItemBg: "#1c352d",
      darkItemSelectedBg: "#365448",
      darkItemSelectedColor: "#fff",
    },
    Card: { borderRadiusLG: 10 },
    Table: {
      headerBg: "#f8f9f6",
      headerColor: "#617069",
      cellPaddingBlock: 14,
    },
    Modal: { borderRadiusLG: 12 },
    Layout: {
      bodyBg: palette.background,
      headerBg: "#fff",
      siderBg: palette.forest,
    },
  },
};
export function createTheme(
  preferences: Preferences,
  reduceMotion: boolean,
): ThemeConfig {
  const preset = themePresets.find((item) => item.id === preferences.themeId)!;
  const appearance = appearancePalettes[preset.mode];
  return {
    ...theme,
    algorithm:
      preset.mode === "dark"
        ? antTheme.darkAlgorithm
        : antTheme.defaultAlgorithm,
    token: {
      ...theme.token,
      colorPrimary: preset.primary,
      colorBgBase: preset.mode === "dark" ? appearance.layout : "#ffffff",
      colorBgLayout: appearance.layout,
      colorBgContainer: appearance.surface,
      colorBgElevated: appearance.elevated,
      colorText: appearance.text,
      colorTextSecondary: appearance.secondary,
      colorTextTertiary: appearance.muted,
      colorTextLightSolid: appearance.onAccent,
      colorBorder: appearance.borderStrong,
      colorBorderSecondary: appearance.border,
      colorSuccess: appearance.success,
      colorSuccessBg: appearance.successBg,
      colorSuccessBorder: appearance.successBorder,
      colorWarning: appearance.warning,
      colorWarningBg: appearance.warningBg,
      colorWarningBorder: appearance.warningBorder,
      colorError: appearance.error,
      colorErrorBg: appearance.errorBg,
      colorErrorBorder: appearance.errorBorder,
      colorInfo: appearance.info,
      colorInfoBg: appearance.infoBg,
      colorInfoBorder: appearance.infoBorder,
      ...(preset.mode === "dark" && {
        colorTextBase: appearance.text,
        colorTextPlaceholder: appearance.muted,
        colorPrimaryText: preset.primary,
        colorPrimaryTextHover: preset.navigationAccent,
        colorPrimaryTextActive: preset.primary,
        colorLink: appearance.info,
        colorLinkHover: "#c7bbdc",
        colorLinkActive: appearance.info,
        colorSuccessText: appearance.success,
        colorWarningText: appearance.warning,
        colorErrorText: appearance.error,
        colorInfoText: appearance.info,
        colorBgSpotlight: appearance.elevated,
        colorBgMask: "rgba(15, 20, 26, 0.38)",
        colorTextDisabled: "#7f8c9b",
        colorBgContainerDisabled: appearance.subtle,
        colorFill: "rgba(176, 190, 207, 0.15)",
        colorFillSecondary: "rgba(176, 190, 207, 0.10)",
        colorFillTertiary: "rgba(176, 190, 207, 0.06)",
        colorFillQuaternary: "rgba(176, 190, 207, 0.035)",
        boxShadow: "0 8px 24px rgba(12, 18, 24, 0.18)",
        boxShadowSecondary: "0 6px 18px rgba(12, 18, 24, 0.16)",
      }),
      borderRadius: preferences.radius,
      // Keep the motion provider mounted so switching this preference preserves page state.
      motion: true,
      motionDurationFast: reduceMotion ? "0s" : "0.1s",
      motionDurationMid: reduceMotion ? "0s" : "0.2s",
      motionDurationSlow: reduceMotion ? "0s" : "0.3s",
    },
    components: {
      ...theme.components,
      Avatar: {
        colorTextLightSolid:
          preset.mode === "dark" ? appearance.text : "#ffffff",
      },
      ...(preset.mode === "dark" && {
        Tooltip: { colorTextLightSolid: appearance.text },
      }),
      Menu: {
        ...theme.components?.Menu,
        itemSelectedBg: preset.selected,
        itemSelectedColor:
          preset.mode === "dark" ? preset.navigationAccent : preset.navigation,
        itemBorderRadius: preferences.radius,
        darkItemBg: preset.navigation,
        darkSubMenuItemBg: preset.navigation,
        darkItemSelectedBg: preset.navigationSelected,
        ...(preset.mode === "dark" && {
          darkItemColor: appearance.secondary,
          darkItemHoverColor: appearance.text,
          darkItemSelectedColor: appearance.text,
          darkGroupTitleColor: appearance.muted,
          darkItemHoverBg: appearance.surface,
        }),
      },
      Card: {
        ...theme.components?.Card,
        borderRadiusLG: preferences.radius + 4,
      },
      Modal: {
        ...theme.components?.Modal,
        borderRadiusLG: preferences.radius + 6,
      },
      Table: {
        ...theme.components?.Table,
        headerBg: appearance.subtle,
        headerColor: appearance.secondary,
      },
      Layout: {
        ...theme.components?.Layout,
        bodyBg: appearance.layout,
        headerBg: appearance.surface,
        siderBg: preset.navigation,
      },
    },
  };
}

/** Build a DaltonUI theme for use with a separate Ant Design ConfigProvider. */
export function createDaltTheme(
  preferences: Partial<Preferences> = {},
): ThemeConfig {
  const normalized = normalizePreferences(preferences);
  return createTheme(normalized, normalized.reduceMotion);
}

/** Scoped CSS variables shared by the library provider and documentation site. */
export function createThemeVariables(
  preferences: Preferences,
  activeTheme: ThemeConfig = createDaltTheme(preferences),
): Record<string, string> {
  const preset = themePresets.find((item) => item.id === preferences.themeId)!;
  const appearance = appearancePalettes[preset.mode];
  const tokens = antTheme.getDesignToken(activeTheme);
  return {
    "--theme-primary": tokens.colorPrimary,
    "--theme-navigation": preset.navigation,
    "--theme-navigation-accent": preset.navigationAccent,
    "--theme-navigation-text":
      preset.mode === "dark" ? appearance.text : "#ffffff",
    "--theme-navigation-muted":
      preset.mode === "dark"
        ? appearance.secondary
        : "color-mix(in srgb, var(--theme-navigation) 30%, white)",
    "--theme-selected": preset.selected,
    "--theme-ink":
      preset.mode === "dark" ? preset.navigationAccent : preset.navigation,
    ...Object.fromEntries(
      Object.entries(appearance).map(([key, value]) => [
        `--ui-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
        value,
      ]),
    ),
    "--ui-text": tokens.colorText,
    "--ui-layout": tokens.colorBgLayout,
    "--ui-secondary": tokens.colorTextSecondary,
    "--ui-muted": tokens.colorTextTertiary,
    "--ui-surface": tokens.colorBgContainer,
    "--ui-elevated": tokens.colorBgElevated,
    "--ui-border": tokens.colorBorderSecondary,
    "--ui-border-strong": tokens.colorBorder,
    "--ui-error": tokens.colorError,
    "--ui-on-accent": tokens.colorTextLightSolid,
    "--theme-primary-soft":
      "color-mix(in srgb, var(--theme-primary) 12%, var(--ui-surface))",
    "--control-radius": `${tokens.borderRadius}px`,
    "--panel-radius": `${tokens.borderRadius + 4}px`,
    "--daltui-font-family": tokens.fontFamily,
  };
}
