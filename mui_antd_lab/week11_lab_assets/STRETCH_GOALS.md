# Stretch Goals — Week 11

These are optional enhancements for fast groups or extra credit.

## A) Validation Ergonomics: MUI + RHF + Zod
- File: `src/MUI_Login_RHF_Zod.tsx`
- Install:
  ```bash
  npm i react-hook-form zod @hookform/resolvers
  ```
- Task:
  1. Replace the basic MUI login with the RHF+Zod variant.
  2. Add a rule: password must include at least one number.
  3. Add a confirm password field with equality check.
  4. Discuss: ergonomics vs. AntD `Form.Item` rules.

## B) AntD Token Tuning for Lighthouse Contrast
- File: `src/App_antd_themed.tsx`
- Install:
  ```bash
  npm i antd
  ```
- Task:
  1. Run Lighthouse before applying the theme.
  2. Swap `App.tsx` to use `App_antd_themed.tsx`.
  3. Adjust `colorPrimary`, `colorText`, and `fontSize` to pass contrast checks.
  4. Document the delta in scores (Accessibility, Performance, Best Practices).

## C) Data-Heavy Table Enhancements (AntD)
- Add column filters and custom render for score (e.g., add a badge for scores > 90).
- Add client-side pagination and compare UX with a MUI table + a manual sort handler.

## D) Memo Depth
- Extend `memo_template.md` with a **Risks & Mitigations** subsection:
  - Risk: vendor lock-in → Mitigation: shared design tokens + wrapper components.
  - Risk: a11y regressions → Mitigation: axe CI, token contrast tests.
