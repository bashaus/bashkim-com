# Cucumber and Playwright E2E

The website E2E suite is `@bashkim-com/website-e2e`. Cucumber feature files describe user-visible scenarios; step definitions use Playwright to interact with and inspect the running website.

## Running tests

Run against the configured default base URL:

```sh
npm run test:e2e --workspace @bashkim-com/website-e2e
```

To test a local website, set the E2E environment variables:

```sh
PLAYWRIGHT_BASE_URL=http://localhost:3000 \
PLAYWRIGHT_BROWSER=chromium \
PLAYWRIGHT_HEADLESS=true \
npm run test:e2e --workspace @bashkim-com/website-e2e
```

`PLAYWRIGHT_BASE_URL` defaults to `https://www.bashkim.com`; browser defaults to Chromium and can also be Firefox. `PLAYWRIGHT_HEADLESS` defaults to `true`. The optional `VERCEL_AUTOMATION_BYPASS_SECRET` lets the Vercel hook set its bypass cookie for protected deployments. Never put secrets in feature files or committed configuration.

CI runs Chromium and Firefox, supports shards, and passes the deployment URL and optional Vercel bypass secret through workflow inputs. The Cucumber configuration writes HTML and JSON reports under `packages/website-e2e/test-results`.

## Structure and lifecycle

- Add scenarios under `packages/website-e2e/features`, grouped by domain.
- Step definitions are loaded from `src/**/*.ts`. Put shared interactions/assertions in `src/step-definitions/general`; keep domain-specific actions with their domain.
- Reuse existing parameter types in `src/parameter-types`. Add a custom parameter type only for a value that has a clear meaning and is reused.
- `E2EWorld` holds the current Playwright context/page and validates Cucumber world parameters with Zod.
- The Playwright hooks launch Chromium or Firefox once, create a fresh context and page for each scenario, attach a screenshot after each scenario, and close the context/browser.
- Global hooks optionally set the Vercel bypass cookie and block Vimeo embeds. Keep setup deterministic and scenario-isolated.

## Writing scenarios and steps

- Describe the expected behavior in concise, natural Gherkin. The phrase “the user” is optional; use natural wording rather than enforcing a prefix.
- Test observable outcomes and interactions rather than component internals or source-code structure.
- Prefer reusable steps for repeated behavior. Keep mappings from Gherkin to Playwright direct; avoid inventing a second abstraction language in step definitions.
- Prefer `getByRole` with an accessible name for controls and semantic content (`button`, `link`, `heading`, `dialog`, `alert`). Scope to a semantic container when the page has several matching controls.
- If a control lacks a role or accessible name, improve the product component's accessibility rather than selecting by class or DOM nesting.
- Use exact text matching for plain prose that has no meaningful ARIA role. Use count assertions when repeated text itself is what the scenario is verifying.
- Keep test data and service failures deterministic. Mock only the boundary relevant to the behavior under test.

## Social integration scenarios

The social panel scenarios live in `features/socials`. They verify each provider's visible panel and, for providers with server-backed content, representative loading/error states.

- GitHub, Medium, and Stack Overflow are backed by social data/server actions. The shared `Given Fetching socials returns a server error` step uses `mockNextServerAction` to intercept Next Server Action POSTs for the socials route and return a deterministic failure. Use this helper when testing that failure boundary; do not intercept unrelated requests.
- LinkedIn currently has no API-backed social feed in this application. Its scenario verifies the user-facing “No API for LinkedIn” panel. Do not add a fake service response or reuse the server-action failure step for that static state.
- Interact with provider controls using their accessible button names, then scope panel assertions to the accessible dialog/drawer. Prefer role-based assertions when the content has a semantic role; use exact text for status copy without a dedicated role.

The LinkedIn behavior is an application contract that can change. If LinkedIn gains a backend integration, update its scenario and mocks to cover the new user-facing loading, success, and failure behavior.
