import { type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  PlayCircle,
} from "lucide-react";
import { moduleBySlug, ORDERED_MODULES } from "@/lib/modules";
import { Deck } from "@/components/Deck";
import { CodeViewer } from "@/components/CodeViewer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Module() {
  const { slug = "" } = useParams();
  const mod = moduleBySlug(slug);

  if (!mod) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">Module not found</h1>
        <Button asChild className="mt-6" variant="outline">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
        </Button>
      </div>
    );
  }

  const idx = ORDERED_MODULES.findIndex((m) => m.slug === slug);
  const prev = idx > 0 ? ORDERED_MODULES[idx - 1] : null;
  const next =
    idx < ORDERED_MODULES.length - 1 ? ORDERED_MODULES[idx + 1] : null;
  const Icon = mod.icon;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border bg-muted">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {mod.title}
          </h1>
          <p className="mt-1 max-w-3xl text-muted-foreground">{mod.tagline}</p>
        </div>
      </div>

      {/* Presentation first. key forces a clean remount per module — reveal.js
          mutates the slide DOM on init, so reusing the container across route
          changes leaves the old deck's slides in place. */}
      <section className="mb-8">
        <Deck key={mod.slug} src={mod.deck} />
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Click the deck and use ← → to navigate · press F for fullscreen · S
          for speaker notes
        </p>
      </section>

      {/* Foldable sections below the deck */}
      <div className="mt-8">
        <Foldable title="Key points">
          <Card>
            <CardContent className="space-y-3 pt-6">
              {mod.keyPoints.map((point) => (
                <div key={point} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-chart-2" />
                  <p className="text-sm leading-relaxed">{point}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </Foldable>

        <Foldable title="Working examples">
          {/* Fixed-height panel so switching tabs never resizes the page. */}
          <Tabs defaultValue={mod.examples[0]?.path} className="flex flex-col">
            <TabsList className="h-auto flex-wrap justify-start gap-1">
              {mod.examples.map((ex) => (
                <TabsTrigger key={ex.path} value={ex.path}>
                  {ex.title}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="relative mt-2 h-[520px]">
              {mod.examples.map((ex) => (
                <TabsContent
                  key={ex.path}
                  value={ex.path}
                  className="absolute inset-0 mt-0 h-full data-[state=inactive]:hidden"
                >
                  <CodeViewer example={ex} />
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </Foldable>

        <Foldable
          title="Videos"
          subtitle="Specific talks on this topic, from the daax.dev video library."
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {mod.videos.map((v) => (
              <a
                key={v.title}
                href={v.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 rounded-lg border bg-card px-4 py-3 transition-colors hover:border-foreground/30"
              >
                <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-sm font-medium">
                    <span>{v.title}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" />
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {v.note}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </Foldable>

        <Foldable title="FAQ">
          <div className="space-y-2">
            {mod.faq.map((item) => (
              <details
                key={item.q}
                className="group/faq rounded-xl border bg-card px-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open/faq:rotate-180" />
                </summary>
                <p className="pb-4 pr-6 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Foldable>

        <Foldable
          title="Further reading"
          subtitle="Grounded in primary sources — read them straight from the vendors."
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {mod.sources.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="group/src flex items-center gap-2 rounded-lg border bg-card px-4 py-3 text-sm transition-colors hover:border-foreground/30"
              >
                <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="flex-1 group-hover/src:underline">
                  {s.title}
                </span>
              </a>
            ))}
          </div>
        </Foldable>
      </div>

      {/* Prev / next */}
      <nav className="mt-12 flex items-center justify-between border-t pt-6">
        {prev ? (
          <Button asChild variant="outline">
            <Link to={`/m/${prev.slug}`}>
              <ArrowLeft className="h-4 w-4" /> {prev.nav}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild>
            <Link to={`/m/${next.slug}`}>
              {next.nav} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <Button asChild variant="outline">
            <Link to="/">
              Back to overview <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </nav>
    </div>
  );
}

/** A collapsible section with a clickable header + chevron. Open by default. */
function Foldable({
  title,
  subtitle,
  defaultOpen = true,
  children,
}: {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group border-t">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="text-lg font-semibold">{title}</span>
          {subtitle && (
            <span className="mt-0.5 block text-sm font-normal text-muted-foreground">
              {subtitle}
            </span>
          )}
        </span>
        <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-6 pt-1">{children}</div>
    </details>
  );
}
