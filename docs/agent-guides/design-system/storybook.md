# Design System Storybook

Storybook is the component explorer for `@bashkim-com/design-system`. Use it to inspect components in isolation, explore supported variants, and provide deterministic representative content.

## Running Storybook

From the repository root:

```sh
npm run dev --workspace @bashkim-com/design-system
```

This starts Storybook on port `6006`. Build it with:

```sh
npm run storybook:build --workspace @bashkim-com/design-system
```

The root `npm run storybook:build` delegates to package builds through Turbo. Storybook discovers `packages/design-system/src/**/stories.tsx`.

## Required stories

Every React component in `packages/design-system/src` must have a colocated `stories.tsx` file. This applies to new components and to existing components whose behavior, supported props, or appearance changes. Stories should show the default state and meaningful supported variants/states. This is a contributor requirement; when touching a component without a story, add one as part of the change.

Non-component modules (for example, types, constants, and utility functions) do not need stories. A story does not replace a Vitest test when the change introduces behavior that needs an automated assertion.

## Story conventions

- Define stories with `Meta` and `StoryObj` from `@storybook/nextjs-vite`, using `satisfies` for type checking.
- Set `component` and a clear `title` in the default metadata.
- Use `args` and controls to make supported props and variants easy to explore.
- Keep stories deterministic. Do not depend on live services or private data.
- For Prismic-backed components, use existing factories from `@bashkim-com/prismic-dal/factories` to build fixture data.
- Shared MUI and Prismic link resolver setup is provided by the global decorators in `packages/design-system/.storybook/preview.ts`. Reuse these decorators instead of repeating their setup in each story.
- Keep stories next to the implementation so their relationship is easy to discover.

When adding or changing stories, run `npm run lint --workspace @bashkim-com/design-system` and `npm run storybook:build --workspace @bashkim-com/design-system`.
