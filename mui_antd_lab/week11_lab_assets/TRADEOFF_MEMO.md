# Trade-Off Memo — MUI vs. Ant Design (Week 11 / Week 12)

**Author:** Raja Droja  
**Date:** April 2026  
**Course:** CMPE 280

---

## 1) Context

**Screen Migrated:** Login form + Data Table  
**Original Stack:** Material UI v6 (`@mui/material`) with plain React `useState` for controlled inputs.  
**Migration Target:** Ant Design v5 (`antd`) with built-in `Form` / `Form.Item` validation.  
**Stretch Enhancement (A):** MUI variant extended with React Hook Form + Zod (password rule + confirm-password field).  
**Stretch Enhancement (B):** AntD `ConfigProvider` with high-contrast theme tokens tuned for Lighthouse accessibility.  
**Stretch Enhancement (C):** AntD Table with custom `Badge`/`Tag` renders, role filters, client-side sort, and pagination.

---

## 2) Observations

### Accessibility
| Concern | MUI (baseline) | AntD (migrated) |
|---|---|---|
| Form labels | `label` prop on `TextField` → renders `<label for>` correctly | `Form.Item label` prop → renders `<label>` correctly |
| Contrast (default) | Default MUI palette passes WCAG AA for large text; body text borderline | Default AntD palette similar; `colorText: #141414` is ~13:1 — pass |
| Contrast (tuned) | N/A | After setting `colorText: #0a0a0a` → ~17:1; `colorPrimary: #0958d9` WCAG AA on white |
| Keyboard nav | MUI `TextField` and `Button` are fully keyboard accessible | AntD `Input`, `Input.Password`, `Button` are fully keyboard accessible |
| Error announcements | MUI `helperText` renders below field; not live-announced by default | AntD `Form.Item` validation messages render inline; screen readers pick up on re-render |
| ARIA roles | MUI adds `aria-invalid`, `aria-describedby` via RHF integration | AntD adds `aria-required`, `aria-invalid` natively |

**Key finding:** Both libraries are roughly equivalent on accessibility out-of-the-box. The tunable `ConfigProvider` tokens in AntD (via `colorText`, `colorPrimary`) make contrast fixes more systematic compared to MUI's `createTheme` deep overrides.

### Performance
| Metric | MUI | AntD |
|---|---|---|
| Approx. bundle contribution | ~120 KB gzipped (tree-shakeable via ES imports) | ~280 KB gzipped (tree-shakeable; full `antd` import is heavy) |
| Tree-shaking | Excellent — only used components included | Good — requires modular import or `babel-plugin-import` for best results |
| CLS (Layout Shift) | Minimal — `Paper`/`TextField` render synchronously | Minimal — `Card`/`Form` CSS-in-JS via `@ant-design/cssinjs` injects at runtime |
| LCP | Fast; MUI uses Emotion (CSS-in-JS); marginal SSR hydration cost | Similar; AntD v5 uses CSS-in-JS too; identical SSR considerations |

**Key finding:** MUI is lighter for simple dashboards. AntD's value-add (built-in table sort/filter/pagination, Form validation) justifies its larger footprint for data-heavy enterprise UIs.

### Developer Experience (DX)
| Aspect | MUI | AntD |
|---|---|---|
| Form validation | Requires RHF + Zod (separate `useForm`, `zodResolver`) | Native `Form.Item rules` array — compact, zero extra deps |
| Table features | Manual sort handler + pagination state | Built-in `sorter`, `filters`, `pagination` props — far less code |
| Theming | `createTheme` → deeply nested; powerful but verbose | `ConfigProvider token` → flat, explicit, easy to reason about |
| TypeScript | Excellent 1st-party types | Good types; some `any` in table `onFilter` |
| Learning curve | Moderate (MUI docs are excellent) | Steeper for non-Chinese engineers; docs partially in Chinese |

### UI Density & Fit
| | MUI | AntD |
|---|---|---|
| Design language | Material Design — rounded, spacious, consumer-friendly | Enterprise compact — denser default spacing, more information per screen |
| Best for | Consumer-facing apps, marketing sites, B2C SaaS | Admin panels, dashboards, B2B SaaS, data-heavy enterprise tools |
| Customization | Emotion-based; design tokens via `createTheme` | CSS-in-JS token system; easy `ConfigProvider` overrides |

---

## 3) Recommendation

**Choose MUI when:**
- Building a consumer-facing or B2C product where Material Design aesthetics feel natural.
- Your team is already familiar with React + MUI or wants tight RHF / Zod integration for complex multi-step forms.
- Bundle size is a strict constraint and the table features are minimal (manual pagination is acceptable).

**Choose AntD when:**
- Building an internal admin dashboard or enterprise B2B tool where information density is more valuable than flashy design.
- You need a data table with built-in sort, filter, and pagination — AntD's `Table` API eliminates hundreds of lines of boilerplate.
- Rapid prototyping: `Form.Item rules` removes the need for a separate validation library for standard cases.

**For this project (CMPE 280 lab):** AntD is the stronger choice. The data table scenario (team scores with filters, sorting, badges) is exactly the enterprise use-case AntD was designed for, and the `ConfigProvider` token system made accessibility tuning straightforward once you understand the semantics.

---

## 4) Risks & Mitigations *(Stretch Goal D)*

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **Vendor lock-in** | Medium | High | Abstract UI behind shared wrapper components (e.g. `<AppButton>`, `<AppTable>`). Keep design tokens in a single `theme.ts` file used by both libraries during transition. |
| **a11y regressions** | Medium | High | Integrate `axe-core` or `jest-axe` into CI. Run Lighthouse on every PR via `lighthouse-ci`. Write contrast-token tests (`@contrast-tools/check`). |
| **Bundle bloat (AntD)** | High | Medium | Use `babel-plugin-import` or ensure Vite tree-shaking is active. Audit with `rollup-plugin-visualizer`. Set `sideEffects: false` in package.json. |
| **TypeScript `any` in AntD filters** | Low | Low | Use explicit `(value: React.Key \| boolean, record: T)` signature — already applied in `AntD_TableDemo.tsx`. |
| **Snapshot test breakage on upgrade** | Medium | Low | Pin major versions (`antd@5`) and use `@testing-library/react` queries (not implementation-detail selectors) in tests. |

---

> **Lighthouse Scores** — *Attach before/after screenshots here after running the audit in Chrome DevTools → Lighthouse.*  
> Baseline (MUI default) → Migrated (AntD with `highContrastTheme` tokens).
