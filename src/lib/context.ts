import { createContext } from "react";
import { defaultPreferences, type Preferences } from "./theme.js";

export const DaltUIContext = createContext<Preferences>(defaultPreferences);
