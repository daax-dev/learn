import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Titlebar } from "@/components/Titlebar";
import { ThemeProvider } from "@/components/theme";
import { Home } from "@/pages/Home";
import { Module } from "@/pages/Module";
import { Settings } from "@/pages/Settings";

export default function App() {
  return (
    <ThemeProvider>
      {/* basename supports deploying under a sub-URI (e.g. /learn) — set at
          build time via VITE_BASE_PATH; defaults to root. */}
      <BrowserRouter
        basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}
      >
        <div className="relative flex min-h-screen flex-col">
          <Titlebar />
          <main className="flex-1 pb-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/m/:slug" element={<Module />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
