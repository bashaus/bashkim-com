# Website E2E conventions

## Gherkin

- Describe observable behavior in concise, natural language. A step does not have to begin with “the user”; choose wording that makes the scenario easy to read.
- Keep scenarios focused on outcomes and interactions, not internal component or implementation details.
- Reuse a generic step when it represents the same user-visible behavior. Add a domain-specific step only when it expresses a meaningful action or assertion that cannot be stated clearly with an existing step.
- Keep each step definition direct: translate the step to a Playwright action or assertion without adding unnecessary helper or abstraction layers.

## Playwright locators

- Prefer accessible locators based on ARIA roles and accessible names. For example, use `getByRole("button", { name: "GitHub" })` for a button, `getByRole("heading", { name: "Featured case studies" })` for a heading, and `getByRole("link", { name: "Cookie policy" })` for a link.
- Scope locators by semantic containers when needed, such as finding a button inside a `dialog` or an alert toast.
- If the needed role or accessible name is missing, add or improve the component’s accessible markup rather than relying on CSS classes, DOM structure, or test-only selectors.
- Use exact text locators for plain content that has no useful semantic role. Do not use text matching to target interactive controls when a role and accessible name are available.
- Avoid implementation-specific selectors unless the UI has no appropriate accessible interface.

## Step definitions

- Keep shared assertions and interactions in the appropriate general step-definition files; keep domain folders for domain-specific behavior.
- Use Cucumber parameter types for values that are reused across steps and have a clear meaning. Avoid custom parameter types or step phrases that only wrap a one-off implementation detail.
- Prefer assertions against semantic roles when verifying elements such as headings, buttons, links, dialogs, and alerts. Use exact text counts for assertions whose purpose is specifically to verify repeated plain text.
