const navyTheme =
  "[--portal-accent:var(--color-brand-navy)] [--portal-accent-hover:var(--color-brand-navy-hover)] [--portal-accent-soft:color-mix(in_srgb,var(--color-brand-navy)_8%,white)]";

export const portalTheme = {
  clinic:
    "[--portal-accent:var(--color-brand-teal)] [--portal-accent-hover:var(--color-brand-teal-hover)] [--portal-accent-soft:color-mix(in_srgb,var(--color-brand-teal)_8%,white)]",
  provider: navyTheme,
  admin: navyTheme,
  superAdmin: navyTheme,
  lab: navyTheme,
  patient: navyTheme,
} as const;
