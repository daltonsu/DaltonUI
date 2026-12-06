import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { DaltUIProvider, type ThemeConfig } from "dalton-ui";
import zhCN from "antd/es/locale/zh_CN";
import dayjs from "dayjs";
import chineseDayjsLocale from "dayjs/locale/zh-cn";
import { weekStarts } from "../lib/date";
import {
  createTheme,
  createThemeVariables,
  appearancePalettes,
  defaultPreferences,
  normalizePreferences,
  themePresets,
  type Preferences,
} from "../lib/theme";

// Preserve existing documentation-site preferences when upgrading the project.
const preferencesKey = "dalton-styles:preferences:v1";

// Give Ant Design a distinct Day.js locale for each week start so mounted
// pickers update through ConfigProvider without changing the global locale.
const dateLocales = weekStarts.map((weekStart) =>
  dayjs.locale(
    { ...chineseDayjsLocale, name: `zh-cn-week-${weekStart}`, weekStart },
    undefined,
    true,
  ),
);

const PreferencesContext = createContext<{
  preferences: Preferences;
  preset: (typeof themePresets)[number];
  appearance: (typeof appearancePalettes)[keyof typeof appearancePalettes];
  activeTheme: ThemeConfig;
  reducedMotion: boolean;
  storageError: boolean;
  settingsOpen: boolean;
  pageScrollOffset: number;
  setSettingsOpen: (open: boolean, trigger?: HTMLElement | null) => void;
  updatePreferences: (value: Partial<Preferences>) => void;
  resetPreferences: () => void;
} | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>(() => {
    try {
      return normalizePreferences(
        JSON.parse(localStorage.getItem(preferencesKey) ?? "null"),
      );
    } catch {
      return { ...defaultPreferences };
    }
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsTriggerRef = useRef<HTMLElement | null>(null);
  const settingsWasOpen = useRef(false);
  const [pageScrollOffset, setPageScrollOffset] = useState(0);
  const [storageError, setStorageError] = useState(false);
  const [systemReducedMotion, setSystemReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    if (settingsOpen) {
      settingsWasOpen.current = true;
      return;
    }
    if (!settingsWasOpen.current) return;
    const frame = requestAnimationFrame(() => {
      settingsTriggerRef.current?.focus({ preventScroll: true });
      settingsWasOpen.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [settingsOpen]);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(preferencesKey, JSON.stringify(preferences));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [preferences]);
  const preset = themePresets.find((item) => item.id === preferences.themeId)!;
  const appearance = appearancePalettes[preset.mode];
  const reducedMotion = preferences.reduceMotion || systemReducedMotion;
  const { weekStartsOn, dateFormat } = preferences;
  const locale = useMemo(() => {
    const datePicker = {
      ...zhCN.DatePicker!,
      lang: {
        ...zhCN.DatePicker!.lang,
        locale: dateLocales[weekStartsOn]!,
        fieldDateFormat: dateFormat,
        fieldDateTimeFormat: `${dateFormat} HH:mm:ss`,
      },
    };
    return { ...zhCN, DatePicker: datePicker, Calendar: datePicker };
  }, [weekStartsOn, dateFormat]);
  const activeTheme = useMemo(
    () => createTheme(preferences, reducedMotion),
    [preferences, reducedMotion],
  );
  useLayoutEffect(() => {
    const root = document.documentElement;
    const variables = createThemeVariables(preferences, activeTheme);
    Object.entries(variables).forEach(([key, value]) =>
      root.style.setProperty(key, value),
    );
    root.dataset.theme = preset.id;
    root.dataset.mode = preset.mode;
    root.style.colorScheme = preset.mode;
    root.dataset.reducedMotion = String(reducedMotion);
  }, [preset, preferences, activeTheme, reducedMotion]);
  return (
    <PreferencesContext.Provider
      value={{
        preferences,
        preset,
        appearance,
        activeTheme,
        reducedMotion,
        storageError,
        settingsOpen,
        pageScrollOffset,
        setSettingsOpen: (open, trigger) => {
          if (open) {
            settingsTriggerRef.current =
              trigger ??
              (document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null);
            setPageScrollOffset(window.scrollY);
          }
          setSettingsOpen(open);
        },
        updatePreferences: (value) =>
          setPreferences((current) =>
            normalizePreferences({ ...current, ...value }),
          ),
        resetPreferences: () => setPreferences({ ...defaultPreferences }),
      }}
    >
      <DaltUIProvider
        preferences={{ ...preferences, reduceMotion: reducedMotion }}
        button={{ autoInsertSpace: false }}
        theme={activeTheme}
        locale={locale}
      >
        {children}
      </DaltUIProvider>
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("PreferencesProvider missing");
  return context;
}
