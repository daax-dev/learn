import { useEffect, useRef, useState } from "react";
import Reveal from "reveal.js";
import Markdown from "reveal.js/plugin/markdown/markdown.esm.js";
import RevealHighlight from "reveal.js/plugin/highlight/highlight.esm.js";
import "reveal.js/dist/reveal.css";
import "highlight.js/styles/github-dark.css";
import "@/reveal-theme.css";
import { Loader2 } from "lucide-react";
import { withBase } from "@/lib/utils";

/**
 * Embedded reveal.js deck. Slides are authored as markdown files served from
 * /public/decks and loaded by reveal's Markdown plugin — everything is
 * same-origin and bundled into the image, so the deck renders fully offline.
 */
export function Deck({ src }: { src: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let deck: Reveal.Api | null = null;
    let destroyed = false;

    deck = new Reveal(el, {
      embedded: true,
      hash: false,
      controls: true,
      progress: true,
      slideNumber: "c/t",
      transition: "slide",
      keyboardCondition: "focused",
      width: 1100,
      height: 680,
      margin: 0.06,
      plugins: [Markdown, RevealHighlight],
    });

    deck
      .initialize()
      .then(() => {
        if (!destroyed) setReady(true);
      })
      .catch(() => {
        if (!destroyed) setReady(true);
      });

    return () => {
      destroyed = true;
      try {
        deck?.destroy();
      } catch {
        /* reveal throws if already torn down; safe to ignore */
      }
    };
  }, [src]);

  return (
    <div className="relative overflow-hidden rounded-xl border bg-card shadow">
      {!ready && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-card text-muted-foreground">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading deck…
        </div>
      )}
      {/* aspect box keeps the embedded deck responsive */}
      <div className="aspect-[1100/680] w-full">
        <div ref={containerRef} className="reveal h-full w-full">
          <div className="slides">
            <section
              data-markdown={withBase(src)}
              data-separator="^\r?\n---\r?\n"
              data-separator-vertical="^\r?\n>>>\r?\n"
              data-separator-notes="^Note:"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
