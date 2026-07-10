import { useEffect, useMemo, useState } from "react";
import hljs from "highlight.js/lib/common";
import "highlight.js/styles/github-dark.css";
import { Check, Copy, Download, FileCode2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ModuleExample } from "@/lib/modules";
import { withBase } from "@/lib/utils";

/**
 * Fetches a working-example file from /public/examples and renders it with
 * syntax highlighting. The same file backs both the on-screen view and the
 * download link, so what you read is exactly what you get — no drift.
 */
export function CodeViewer({ example }: { example: ModuleExample }) {
  const url = withBase(`examples/${example.path}`);
  const [code, setCode] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setCode(null);
    setError(false);
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .then((t) => !cancelled && setCode(t))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [url]);

  const highlighted = useMemo(() => {
    if (code == null) return "";
    try {
      return hljs.highlight(code, { language: example.language }).value;
    } catch {
      return hljs.highlightAuto(code).value;
    }
  }, [code, example.language]);

  const filename = example.path.split("/").pop() ?? example.path;

  function copy() {
    if (code == null) return;
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b bg-muted/40 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2 text-sm">
          <FileCode2 className="h-4 w-4 shrink-0 text-muted-foreground" />
          <span className="truncate font-mono">{filename}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={copy}
            disabled={code == null}
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copied ? "Copied" : "Copy"}
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <a href={url} download={filename}>
              <Download className="h-4 w-4" /> Download
            </a>
          </Button>
        </div>
      </div>
      <p className="border-b bg-card px-4 py-2 text-xs text-muted-foreground">
        {example.blurb}
      </p>
      <div className="max-h-[520px] overflow-auto">
        {error ? (
          <p className="p-4 text-sm text-destructive">
            Could not load {filename}.
          </p>
        ) : code == null ? (
          <p className="flex items-center gap-2 p-4 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading…
          </p>
        ) : (
          <pre className="p-4 text-[13px] leading-relaxed">
            <code
              className="hljs bg-transparent font-mono"
              // highlight.js output is escaped HTML from a trusted local file
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
          </pre>
        )}
      </div>
    </div>
  );
}
