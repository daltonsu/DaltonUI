// Foundation components and their types keep the Ant Design API.
export * from "antd";
export { DaltUIProvider } from "./DaltUIProvider.js";
export type { DaltUIProviderProps } from "./DaltUIProvider.js";
export { DateTimeRangePicker } from "./DateTimeRangePicker.js";
export type {
  DateTimeRange,
  DateTimeRangePickerProps,
} from "./DateTimeRangePicker.js";
export {
  appearancePalettes,
  createDaltTheme,
  createThemeVariables,
  defaultPreferences,
  normalizePreferences,
  themePresets,
  theme as daltTheme,
} from "./theme.js";
export type { CornerRadius, Preferences, ThemeId } from "./theme.js";
export { dateFormats, weekStartOptions } from "./date.js";
export type { DateFormat, WeekStart } from "./date.js";
import "./style.css";
