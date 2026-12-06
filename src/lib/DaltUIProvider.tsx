import { useMemo, type CSSProperties } from "react";
import {
  App,
  ConfigProvider,
  type ConfigProviderProps,
  type ThemeConfig,
} from "antd";
import { DaltUIContext } from "./context.js";
import {
  createTheme,
  createThemeVariables,
  defaultPreferences,
  normalizePreferences,
  themePresets,
  type Preferences,
} from "./theme.js";

export interface DaltUIProviderProps extends Omit<
  ConfigProviderProps,
  "theme"
> {
  /** Controlled appearance settings. No browser storage or document mutation. */
  preferences?: Partial<Preferences>;
  /** Ant Design tokens and per-component overrides, merged with the preset. */
  theme?: ThemeConfig;
  className?: string;
  style?: CSSProperties;
}

function mergeTheme(base: ThemeConfig, overrides?: ThemeConfig): ThemeConfig {
  const components = { ...base.components };
  for (const name of Object.keys(overrides?.components ?? {})) {
    const key = name as keyof NonNullable<ThemeConfig["components"]>;
    Object.assign(components, {
      [key]: { ...components[key], ...overrides!.components![key] },
    });
  }
  return {
    ...base,
    ...overrides,
    token: { ...base.token, ...overrides?.token },
    components,
  };
}

export function DaltUIProvider({
  children,
  preferences = defaultPreferences,
  theme,
  className,
  style,
  button,
  ...config
}: DaltUIProviderProps) {
  const normalized = useMemo(
    () => normalizePreferences(preferences),
    [preferences],
  );
  const activeTheme = useMemo(
    () => mergeTheme(createTheme(normalized, normalized.reduceMotion), theme),
    [normalized, theme],
  );
  const variables = useMemo(
    () => createThemeVariables(normalized, activeTheme),
    [normalized, activeTheme],
  );
  const preset = themePresets.find((item) => item.id === normalized.themeId)!;
  return (
    <DaltUIContext.Provider value={normalized}>
      <ConfigProvider
        {...config}
        button={{ autoInsertSpace: false, ...button }}
        theme={activeTheme}
      >
        <App
          className={["daltui", className].filter(Boolean).join(" ")}
          style={
            {
              ...variables,
              colorScheme: preset.mode,
              ...style,
            } as CSSProperties
          }
        >
          {children}
        </App>
      </ConfigProvider>
    </DaltUIContext.Provider>
  );
}
