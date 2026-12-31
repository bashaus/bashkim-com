# TypeScript

Workspace TypeScript projects share the strict compiler options in `packages/tsconfig/tsconfig.base.json`. Follow these constraints in application, package, test, and configuration code.

## Compiler settings

The shared configuration enables strict type checking, isolated modules, bundler module resolution, and checks including `noUnusedLocals`, `noUnusedParameters`, `noImplicitOverride`, `noImplicitReturns`, and `noFallthroughCasesInSwitch`. It also enables JSON modules and import-extension rewriting. Do not weaken these settings to avoid fixing a local type issue.

- Extend `@bashkim-com/tsconfig/tsconfig.base.json` for application/test projects.
- Use `@bashkim-com/tsconfig/tsconfig.lib.json` for libraries that emit declarations.
- The website `tsconfig.json` adds the Next.js plugin and the `@/*` alias for `src`. Keep path aliases aligned with actual package configuration.

## Type-safe implementation

- Give exported APIs and component props clear types. Follow local patterns such as `Readonly<PropsWithChildren<...>>` for immutable React props.
- Prefer inference for local values and explicit types at public boundaries; avoid redundant annotations that do not clarify the contract.
- Use `import type` for type-only imports when appropriate.
- Avoid `any` and unchecked type assertions. Use narrow types, guards, discriminated unions, or existing shared types instead.
- TypeScript types disappear at runtime. Validate untrusted inputs (environment values, request data, serialized content) with the repository's Zod schemas and derive static types from those schemas when useful.
- Respect `noUnused*` and `noImplicitReturns`; remove unused code and make control flow exhaustive rather than suppressing diagnostics.
- Reuse package-exported types and APIs instead of importing another package's private source files.

Run the affected package's lint, tests, and compile/build command to catch type and integration errors. The root `npm run compile` delegates compilation tasks through Turbo.
