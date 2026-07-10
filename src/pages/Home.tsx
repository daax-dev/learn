import { Link } from "react-router-dom";
import { ArrowRight, Terminal } from "lucide-react";
import { ORDERED_MODULES } from "@/lib/modules";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Home() {
  const first = ORDERED_MODULES[0];
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <section className="mx-auto max-w-3xl text-center">
        <Badge variant="secondary" className="mb-4">
          <Terminal className="mr-1 h-3 w-3" /> Effective Agentic Coding
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Drive Claude Code like an engineer, not a slot machine.
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A hands-on track: start from a spec, manage context, close the testing
          loop, lock down your setup, get a second model to review, and loop to
          done. Every module opens with a presentation and ships working
          examples you can copy.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg">
            <Link to={`/m/${first.slug}`}>
              Start with “{first.nav}” <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ORDERED_MODULES.map((m) => {
          const Icon = m.icon;
          return (
            <Link key={m.slug} to={`/m/${m.slug}`} className="group">
              <Card className="h-full transition-colors group-hover:border-foreground/30">
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border bg-muted">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {String(m.order).padStart(2, "0")}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{m.title}</CardTitle>
                  <CardDescription>{m.tagline}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
