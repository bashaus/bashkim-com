# next-intl

The website uses `next-intl` for locale-aware routing and translations. Keep locale definitions, route helpers, message loading, and UI copy aligned.

## Locale and routing sources

- `packages/website/src/i18n/locale.ts` defines the `Locale` enum, supported locale validation, default locale, and locale metadata.
- `src/i18n/routing.ts` defines `next-intl` routing and localized pathnames. Use this as the source of truth for locale-aware routes.
- `src/i18n/navigation.ts` exports localized `Link`, `redirect`, `usePathname`, `useRouter`, and `getPathname` helpers. Use these for internal navigation so locale prefixes and routing configuration are preserved.
- The Next.js config installs `next-intl/plugin`; `src/i18n/request.ts` loads the selected message bank and returns request configuration.
- The `[locale]` layout validates the route locale and provides `NextIntlClientProvider`. Follow this boundary when adding locale-dependent pages.

## Translations

- Translation messages are provided by `@bashkim-com/website-i18n`, with exports for English, Catalan, and Spanish. Message files live under `packages/website-i18n/messages`.
- In Server Components and server code, use the server APIs such as `getTranslations` from `next-intl/server`. In Client Components, use hooks such as `useTranslations` and `useLocale`.
- Prefer translated strings over inline user-facing strings in website code so copy can be managed and translated through Crowdin. This includes visible text, page metadata, accessible names and labels, button/link names, and user-facing errors.
- Add the source message to the appropriate namespace in the English message file and use the matching key through `getTranslations` or `useTranslations`; do not create one-off translation mechanisms or embed English fallbacks in components.
- Keep translation namespaces aligned with the existing component/page namespace conventions.
- Add/update all supported translations through the repository's localization workflow. The i18n package's `compile` script pulls messages through Crowdin and may require local credentials.
- The development pseudo-locale is generated from English by `pseudolocalizeMessages`; preserve that behavior when changing message-loading logic.

## Tests

For locale routing, detection, and cookie behavior, follow the focused tests in `src/i18n/determine-locale`. Use the website Vitest setup for unit tests and Cucumber E2E tests for browser-visible language/routing behavior.
