// Terminal Themes. Copyright (C) 2026 lelCodes. Licensed under GPL-3.0-or-later; see LICENSE.

import "./App.css";
import {
  BackLink,
  Card,
  FooterCredits,
  RecipeCard,
  ThemeSwitcher,
  useAnsiMode,
  useTheme,
  type Recipe,
} from "@lelcodes/ui";
import { Terminal } from "./terminal";

const SURFACE_TOKENS = [
  { token: "--bg", label: "Page" },
  { token: "--panel", label: "Panel" },
  { token: "--code-bg", label: "Code" },
  { token: "--border", label: "Border" },
  { token: "--text", label: "Text" },
  { token: "--text-h", label: "Heading" },
  { token: "--accent", label: "Accent" },
  { token: "--on-accent", label: "On accent" },
];

const RAMP_TOKENS = [
  ...Array.from({ length: 11 }, (_, i) => ({
    token: `--item-${i}`,
    label: String(i),
  })),
  { token: "--item-forced", label: "forced" },
];

const SAMPLE_RECIPE: Recipe = {
  title: "Recipe card",
  totalTime: "30 min",
  times: [
    { label: "Prep", value: "5 min" },
    { label: "Cook", value: "20 min" },
  ],
  ingredients: ["1 bag cranberries", "1 cup orange juice", "1 cup sugar"],
  steps: [
    { action: "Combine everything in a pot over low heat" },
    { checkpoint: "When simmering", action: "Cover with a lid" },
    { checkpoint: "After berries burst", action: "Taste and adjust" },
  ],
};

function App() {
  const [theme, setTheme] = useTheme();
  const [ansiMode, setAnsiMode] = useAnsiMode(theme);

  return (
    <main className="page">
      <BackLink />

      <h1>Terminal Themes</h1>
      <p className="tagline">
        Ten macOS-Terminal-inspired palettes as plain CSS custom properties, applied via{" "}
        <code>&lt;html data-theme&gt;</code>.
      </p>

      <ThemeSwitcher theme={theme} onChange={setTheme} />

      <Terminal ansiMode={ansiMode} onAnsiModeChange={setAnsiMode} />

      <Card heading="Surfaces & text" className="panel">
        <div className="swatches">
          {SURFACE_TOKENS.map((t) => (
            <div key={t.token} className="swatch">
              <div className="chip" style={{ background: `var(${t.token})` }} />
              <b>{t.label}</b>
              <code>{t.token}</code>
            </div>
          ))}
        </div>
      </Card>

      <Card heading="Categorical ramp" className="panel">
        <div className="ramp">
          {RAMP_TOKENS.map((t) => (
            <div
              key={t.token}
              className={`ramp-cell${t.label === "forced" ? " ramp-cell-forced" : ""}`}
              style={{ background: `var(${t.token})` }}
            >
              {t.label}
            </div>
          ))}
        </div>
      </Card>

      <RecipeCard recipe={SAMPLE_RECIPE} className="panel" />

      <FooterCredits
        licenseHref="https://github.com/lelCodes/terminal-themes/blob/main/LICENSE"
        repoHref="https://github.com/lelCodes/terminal-themes"
        repoLabel="terminal-themes on GitHub"
        year={2026}
      />
    </main>
  );
}

export default App;

// dark -
