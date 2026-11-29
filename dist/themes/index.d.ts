import { catppuccinDark } from "./catppuccin-dark.js";
import { catppuccinLight } from "./catppuccin-light.js";
import { draculaDark } from "./dracula-dark.js";
import { draculaLight } from "./dracula-light.js";
import { gruvboxDark } from "./gruvbox-dark.js";
import { gruvboxLight } from "./gruvbox-light.js";
import { solarizedDark } from "./solarized-dark.js";
import { solarizedLight } from "./solarized-light.js";
import { tokyoNightDark } from "./tokyo-night-dark.js";
import { tokyoNightLight } from "./tokyo-night-light.js";
import type { LogTheme } from "../src/types.js";
export { catppuccinDark, catppuccinLight, draculaDark, draculaLight, gruvboxDark, gruvboxLight, solarizedDark, solarizedLight, tokyoNightDark, tokyoNightLight, };
/** Canonical dark/light pairs. */
export declare const BUILT_IN_THEME_PAIRS: readonly [readonly ["solarized-dark", "solarized-light"], readonly ["gruvbox-dark", "gruvbox-light"], readonly ["tokyo-night-dark", "tokyo-night-light"], readonly ["dracula-dark", "dracula-light"], readonly ["catppuccin-dark", "catppuccin-light"]];
export declare const BUILT_IN_THEMES: Record<string, LogTheme>;
export declare function builtInThemeIds(): string[];
//# sourceMappingURL=index.d.ts.map