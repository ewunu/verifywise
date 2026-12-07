/**
 * Frontend feature flags.
 *
 * Simple compile-time toggles for hiding features from the UI without removing
 * their code. Flip a flag and every gated touch point follows.
 */

/**
 * AI Gateway "Prompts" feature (prompt library / templates).
 *
 * When false, the Prompts page is unrouted, its sidebar item and breadcrumbs
 * are hidden, the Endpoints prompt-template picker stays dormant, and the
 * user-guide article is unregistered. The page, editor, backend router, CRUD,
 * and database tables remain in place; set this to true to surface it again.
 */
export const SHOW_AI_GATEWAY_PROMPTS = false;

/*
 * Interscope (Bank of Ghana CISD + NIST AI RMF) phase 1: modules outside the
 * governance scope are hidden, not removed. Each flag hides the module's
 * sidebar entry (and its app switcher tile where it has one); routes, backend
 * and data stay in place, so setting a flag to true brings the module back.
 * Product book decision 1, 7 Dec 2026: Shadow AI stays visible.
 */

/** LLM Evals (experiments, scorers, bias audits, arena). */
export const SHOW_LLM_EVALS = false;

/** AI Gateway and its Agent controls (LLM proxy, guardrails, MCP agent runs). */
export const SHOW_AI_GATEWAY = false;

/** AI Trust Index (public AI app ratings). */
export const SHOW_AI_TRUST_INDEX = false;

/** Public AI trust center page. */
export const SHOW_AI_TRUST_CENTER = false;

/** AI Detection code scanning (repositories, scans). Shadow AI is not affected. */
export const SHOW_AI_CODE_SCAN = false;

/**
 * Frameworks hidden from the add-framework pickers: EU AI Act (1), ISO 42001
 * (2) and EU AI Act (organization) (29). Interscope uses the BoG CISD and NIST
 * AI RMF instead. A framework already attached to a use case or the
 * organization stays visible there, so no existing work disappears.
 */
export const HIDDEN_FRAMEWORK_IDS: readonly number[] = [1, 2, 29];
