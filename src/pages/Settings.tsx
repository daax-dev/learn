import { Link } from "react-router-dom";
import { ArrowLeft, Check, Monitor, Moon, Palette, Sun } from "lucide-react";
import { useTheme, type Mode } from "@/components/theme";
import { PRESETS, type ThemePreset } from "@/lib/themes";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MODES: { value: Mode; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

/** Full-screen settings page. Currently: appearance (mode + color scheme). */
export function Settings() {
  const { mode, setMode, presetId, setPresetId } = useTheme();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link to="/">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
      </Button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-muted-foreground">
          Preferences are saved in your browser and apply across the whole site.
        </p>
      </div>

      {/* Appearance: light / dark / system */}
      <Card className="mb-6">
        <CardContent className="space-y-4 p-6">
          <div>
            <h2 className="text-sm font-semibold">Appearance</h2>
            <p className="text-sm text-muted-foreground">
              Light, dark, or follow your operating system.
            </p>
          </div>
          <div className="grid max-w-md grid-cols-3 gap-2">
            {MODES.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setMode(value)}
                aria-pressed={mode === value}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-lg border px-3 py-3 text-sm transition-colors hover:bg-accent",
                  mode === value
                    ? "border-foreground/40 bg-accent font-medium"
                    : "border-border text-muted-foreground",
                )}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Color scheme: full presets (light + dark) */}
      <Card className="mb-6">
        <CardContent className="space-y-4 p-6">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <Palette className="h-4 w-4" /> Color scheme
            </h2>
            <p className="text-sm text-muted-foreground">
              Reskins the whole site — nav, cards, code, and the presentations —
              in both light and dark mode.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {PRESETS.map((preset) => {
              const active = presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPresetId(preset.id)}
                  aria-pressed={active}
                  className={cn(
                    "flex flex-col gap-2 rounded-xl border p-4 text-left transition-colors",
                    active
                      ? "border-transparent ring-2 ring-ring"
                      : "border-border hover:bg-accent",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <PresetSwatch preset={preset} />
                    <span className="text-sm font-medium">{preset.name}</span>
                    {active && (
                      <Check className="ml-auto h-4 w-4 text-primary" />
                    )}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {preset.description}
                  </span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/**
 * A little swatch that samples the preset's primary / accent / a chart color in
 * BOTH modes, so each scheme reads at a glance. `hsl(<triplet>)` is valid CSS,
 * so the stored "H S% L%" strings drop straight in.
 */
function PresetSwatch({ preset }: { preset: ThemePreset }) {
  const dots = [
    preset.dark.background,
    preset.light.primary,
    preset.dark.primary,
    preset.light.chart3,
  ];
  return (
    <span className="flex shrink-0 items-center -space-x-1">
      {dots.map((t, i) => (
        <span
          key={i}
          className="h-5 w-5 rounded-full ring-1 ring-border"
          style={{ backgroundColor: `hsl(${t})` }}
        />
      ))}
    </span>
  );
}
