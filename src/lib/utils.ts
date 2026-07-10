import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Resolve a public-asset path against the deployment base URL so decks and
 * examples load whether the app is served at the domain root or under a
 * sub-URI (e.g. /learn). `import.meta.env.BASE_URL` is "/" or "/learn/".
 */
export function withBase(path: string): string {
  return (
    import.meta.env.BASE_URL.replace(/\/$/, "") + "/" + path.replace(/^\//, "")
  );
}
