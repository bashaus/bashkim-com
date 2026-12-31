# Material UI

The website and Design System use MUI for React UI components and theming. Keep shared design decisions in the Design System theme and website-specific behavior in the website theme.

## Theme ownership and setup

- `packages/design-system/src/material-ui/index.tsx` exports the shared theme, including light/dark color schemes, CSS variables, and component overrides.
- `packages/website/src/libraries/material-ui/theme/index.ts` extends the shared theme with website-specific overrides. Add an override to the appropriate `components/Mui<Component>` module rather than duplicating it across pages.
- The website `SiteLayout` provides the MUI `ThemeProvider`; the locale layout wraps it with `AppRouterCacheProvider` for App Router style handling.
- Storybook's global MUI decorator applies the Design System theme. Component stories should rely on that shared decorator unless they specifically document a different theme.

## Component use

- Prefer MUI components and theme tokens over hand-built controls or one-off CSS when an existing MUI component fits.
- Use `sx` for local, component-scoped styling. Put reusable or application-wide defaults, variants, and overrides in the theme.
- Preserve semantic HTML and accessible roles/names when selecting MUI components and configuring their props. For example, icon-only `IconButton`s need a meaningful `aria-label`.
- Keep navigation links locale-aware. In the website, the MUI `Link` is themed to use the `next-intl` navigation `Link`; use that integration for internal navigation rather than bypassing it with a raw anchor.
- When changing a component's appearance or supported variants in the Design System, update its Storybook stories as described in the [Storybook guide](../design-system/storybook.md).

## Next.js integration

The current website uses `@mui/material-nextjs/v14-appRouter`'s `AppRouterCacheProvider` in the locale layout. Preserve the repository's established cache-provider placement and consult documentation for the installed MUI/Next.js versions before changing integration APIs.
