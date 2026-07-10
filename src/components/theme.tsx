import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  applyPreset,
  DEFAULT_PRESET,
  resolvePreset,
  type ThemePreset,
} from "@/lib/themes";

export type Mode = "light" | "dark" | "system";
type Resolved = "light" | "dark";

interface ThemeContextValue {
  mode: Mode;
  resolved: Resolved;
  setMode: (m: Mode) => void;
  presetId: string;
  setPresetId: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function systemPrefersDark(): boolean {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
}

function resolveMode(mode: Mode): Resolved {
  if (mode === "system") return systemPrefersDark() ? "dark" : "light";
  return mode;
}

function readMode(): Mode {
  const s = localStorage.getItem("theme");
  return s === "light" || s === "dark" || s === "system" ? s : "dark";
}

function readPresetId(): string {
  return resolvePreset(localStorage.getItem("themePreset")).id;
}

function paint(mode: Mode, preset: ThemePreset): Resolved {
  const resolved = resolveMode(mode);
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.setAttribute("data-theme", resolved);
  applyPreset(preset, resolved === "dark");
  return resolved;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>(() => readMode());
  const [presetId, setPresetIdState] = useState<string>(() => readPresetId());
  const [resolved, setResolved] = useState<Resolved>(() => resolveMode(mode));

  // Repaint whenever mode or preset changes; persist both.
  useEffect(() => {
    setResolved(paint(mode, resolvePreset(presetId)));
    localStorage.setItem("theme", mode);
    localStorage.setItem("themePreset", presetId);
  }, [mode, presetId]);

  // Follow the OS while in "system" mode.
  useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setResolved(paint(mode, resolvePreset(presetId)));
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode, presetId]);

  return (
    <ThemeContext.Provider
      value={{
        mode,
        resolved,
        setMode: setModeState,
        presetId,
        setPresetId: setPresetIdState,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}

export { DEFAULT_PRESET };
