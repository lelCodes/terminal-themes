// Terminal Themes. Copyright (C) 2026 lelCodes. Licensed under GPL-3.0-or-later; see LICENSE.
//
// @lelcodes/ui — shared UI for the lelcodes.github.io sites. Every stylesheet
// is imported by the component that wears it, never by this barrel: a barrel
// side-effect import gets tree-shaken in workspace builds even with the
// sideEffects globs (Rollup skips them for symlinked source), which is how the
// showcase once shipped a skinless back-link pill. The iPhone SE smoke spec
// lives behind the ./se-smoke subpath so Playwright stays out of app bundles.

export { BackLink, BACK_LINK_DEFAULT_HREF, BACK_LINK_DEFAULT_LABEL } from "./back-link";
export { Select } from "./select";
export { Collapsible, type CollapsibleProps } from "./collapsible";
export { Card, type CardProps } from "./card";
export {
  RecipeCard,
  type Recipe,
  type RecipeActionStep,
  type RecipeCardProps,
  type RecipeIngredient,
  type RecipeIngredientGroup,
  type RecipeStep,
  type RecipeStepSection,
  type RecipeTime,
} from "./recipe-card";
export { BlogPost, formatPostDate, type BlogPostProps } from "./blog-post";
export { FilterBar, FilterChip, type FilterBarProps, type FilterChipProps } from "./filter-bar";
export { Switch, type SwitchProps } from "./switch";
export {
  SaveStatus,
  SAVE_STATUS_DEFAULT_LABELS,
  type SaveState,
  type SaveStatusProps,
} from "./save-status";
export { ResetButton, type ResetButtonProps } from "./reset-button";
export { NumberStepper, type NumberStepperProps } from "./number-stepper";
export { Tabs, type TabItem, type TabsProps } from "./tabs";
export {
  AboutList,
  AboutPanel,
  type AboutListItem,
  type AboutListProps,
  type AboutPanelProps,
  type AboutSection,
} from "./about-panel";
export {
  FooterCredits,
  DEFAULT_OWNER,
  DEFAULT_OWNER_HREF,
  DEFAULT_LICENSE_LABEL,
} from "./footer-credits";
export {
  ThemeSwitcher,
  useTheme,
  useAnsiMode,
  THEMES,
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  LIGHT_THEMES,
  applyTheme,
  applyAnsiMode,
  naturalAnsiMode,
  loadTheme,
  saveTheme,
  seedDefaultTheme,
  isThemeId,
  type AnsiMode,
  type ThemeId,
  type ThemeOption,
} from "./theme";
