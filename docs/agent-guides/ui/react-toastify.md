# React-Toastify

The website uses React-Toastify for toast notifications. Follow the shared container and custom-content patterns so notifications remain consistent, accessible, and testable.

## Container and creation

- `packages/website/src/components/ToastController` owns the shared `ToastContainer`. It is mounted once from `SiteLayout`, uses the MUI app-bar z-index, and applies the site-wide position and styles.
- Create notifications with `toast(...)` from `react-toastify`; do not add another container for an individual feature.
- Use a stable `toastId` for a notification that must not appear more than once when the triggering effect or action runs again.
- Pass a custom React component when the notification needs structured content or actions. Type its props from `ToastContentProps`.
- Set per-toast options such as `autoClose`, `closeOnClick`, and `draggable` when the notification's behavior differs from the shared defaults. Persistent consent notices should not close through timeout, body click, or drag.

## Lifecycle and dismissal

- For toast creation from a React effect, use an empty dependency array when it should run once, guard against stale async work during cleanup, and check the guard before showing the toast.
- Custom toast content receives `closeToast`. For an action that must persist data (such as cookie consent), complete and await that action before calling `closeToast` or navigating away.
- Do not rely on `onClose` to persist user intent when dismissal itself is asynchronous. Put persistence in the explicit action handler so it can finish before the notification closes.
- Provide explicit event handlers for toast actions; keep nontrivial async work out of inline JSX callbacks.

## Accessibility and E2E

- A Toastify notification is exposed as an alert. Give custom toast content a semantic heading and give icon-only close controls an accessible name.
- In E2E tests, identify the specific toast by its alert role and heading, then scope close-button actions inside that toast. Do not select `.last()` or assume only one toast exists when multiple notifications can be shown.
- Use a generic Cucumber step such as “the user closes the toast with the heading …” and map it to role-based Playwright locators. Assertions about a toast should target the toast role/heading, not count a piece of its text in the whole page.
- Keep user-facing toast text and accessible labels translated through `next-intl` so Crowdin can manage them.
