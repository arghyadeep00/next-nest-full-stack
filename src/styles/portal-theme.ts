const primaryTheme =
  "[--portal-accent:var(--color-primary)] [--portal-accent-hover:var(--color-primary-hover)] [--portal-accent-soft:var(--color-primary-soft)]";

export const portalTheme = {
  clinic:
    "[--portal-accent:var(--color-accent)] [--portal-accent-hover:var(--color-accent-hover)] [--portal-accent-soft:var(--color-accent-soft)]",
  provider: primaryTheme,
  admin: primaryTheme,
  superAdmin: primaryTheme,
  lab: primaryTheme,
  patient: primaryTheme,
} as const;
