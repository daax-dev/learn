import { Fragment } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Settings as SettingsIcon, Terminal } from "lucide-react";
import { ORDERED_MODULES } from "@/lib/modules";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Top-level navigation. The high-level categories (learning modules) are the
 * primary nav, shown in sequence with a chevron between them; the active module
 * is a filled pill so it's unmistakable which one you're on.
 */
export function Titlebar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-semibold">
          <Terminal className="h-5 w-5" />
          <span>
            learn<span className="text-muted-foreground">.daax.dev</span>
          </span>
        </Link>

        <nav className="hidden flex-1 items-center overflow-x-auto md:flex">
          {ORDERED_MODULES.map((m, i) => (
            <Fragment key={m.slug}>
              {i > 0 && (
                <ArrowRight className="mx-1 h-3.5 w-3.5 shrink-0 text-muted-foreground/40" />
              )}
              <NavLink
                to={`/m/${m.slug}`}
                className={({ isActive }) =>
                  cn(
                    "shrink-0 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                    isActive
                      ? "bg-primary font-semibold text-primary-foreground shadow-sm"
                      : "font-medium text-muted-foreground hover:bg-accent hover:text-foreground",
                  )
                }
              >
                {m.nav}
              </NavLink>
            </Fragment>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Settings" asChild>
            <Link to="/settings">
              <SettingsIcon className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
