# Testing overview

Use the narrowest test layer that proves the behavior being changed. This repository has package-level Vitest suites, a Cucumber/Playwright website E2E suite, and Storybook for exploring the Design System.

## Test locations

| Test type | Location | Covers |
| --- | --- | --- |
| Vitest | `packages/*/src/**/*.spec.ts(x)` | Unit logic and isolated React component behavior |
| Cucumber/Playwright | `packages/website-e2e/features/**/*.feature` | End-to-end user-visible website behavior |
| Storybook | `packages/design-system/src/**/stories.tsx` | Isolated Design System component states and variants |

## Common commands

Run a package's tests from the repository root:

```sh
npm test --workspace @bashkim-com/website
npm test --workspace @bashkim-com/socials
npm test --workspace @bashkim-com/design-system
```

Run the website E2E suite:

```sh
npm run test:e2e --workspace @bashkim-com/website-e2e
```

The root `npm test`, `npm run test:e2e`, and `npm run storybook:build` commands delegate to workspace tasks through Turbo. Prefer a package-scoped command while iterating, then run broader checks when the change affects shared behavior.

These test layers complement each other: a story helps inspect a visual state, a Vitest test checks isolated behavior, and an E2E scenario verifies the integrated user flow. Add or update the layer that matches the behavior changed; do not treat a story as a substitute for a behavioral test.
