# Week 11 Lab Assets — MUI ↔ Ant Design Migration

This folder contains **ready-to-use React + TypeScript component files** for your lab:
- **MUI Login & Table demos**
- **Ant Design Login & Table demos**
- **Two App entry points** (one for MUI, one for AntD) to quickly switch contexts
- A **Trade-off Memo template**

You can use these in **CodeSandbox** or locally with `vite`/`create-react-app`.

---

## 1) Quick Start — CodeSandbox (Recommended)

**Option A: MUI**
1. Create a new sandbox from template: **React + TypeScript**.
2. Open terminal in the sandbox and run:
   ```bash
   npm i @mui/material @emotion/react @emotion/styled @mui/icons-material
   ```
3. Create folders `src/MUI` and `src/AntD`, then copy the files from this package.
4. Replace your `src/App.tsx` with `src/App_mui.tsx` contents.

**Option B: Ant Design**
1. Create a new sandbox: **React + TypeScript**.
2. Install AntD:
   ```bash
   npm i antd
   ```
3. Create folders `src/MUI` and `src/AntD`, then copy the files.
4. Replace your `src/App.tsx` with `src/App_antd.tsx` contents.

> Tip: To *migrate*, start from `App_mui.tsx` and component files in `src/MUI`, then **incrementally replace** MUI components with AntD counterparts.

---

## 2) Quick Start — Local (Vite)

```bash
npm create vite@latest week11-lab -- --template react-ts
cd week11-lab
npm i
# Install UI libs
npm i @mui/material @emotion/react @emotion/styled @mui/icons-material antd
# (Optional) Types
npm i -D @types/react @types/react-dom
# Copy files from this package into ./src
# Start dev server
npm run dev
```

Replace `src/main.tsx` to import either `App_mui` or `App_antd` as desired.

---

## 3) Files Overview

- `src/MUI/Login.tsx` — MUI login form (a11y-first, spacious)
- `src/MUI/TableDemo.tsx` — MUI table demo
- `src/AntD/Login.tsx` — AntD login form (Form.Item, compact)
- `src/AntD/TableDemo.tsx` — AntD table demo (sorting/pagination)
- `src/App_mui.tsx` — App shell using MUI components
- `src/App_antd.tsx` — App shell using AntD components
- `memo_template.md` — 1-page trade-off memo template

---

## 4) Lighthouse Audit Instructions

1. Open the app in **Chrome**.
2. Open **DevTools → Lighthouse** (or **Core Web Vitals** via **Performance** tab).
3. Run **Mobile** and **Desktop** audits.
4. Capture **Before** (MUI) and **After** (AntD) screenshots for:
   - Accessibility
   - Performance
   - Best Practices
5. Note any **contrast** or **aria** issues. If you see “Low contrast”, try modifying theme **tokens** (MUI) or AntD **theme tokens**.

---

## 5) Migration Pointers

- **TextField (MUI)** → **Form.Item + Input (AntD)**
- **Button (MUI)** → **Button (AntD)**
- **Table (MUI)** → **Table (AntD)** (AntD has sorting/pagination built-in)
- **Theme tokens**: `createTheme` (MUI) vs AntD `theme` config or CSS variables.

---

## 6) Deliverables

- Working **AntD-migrated screen**
- **Before/After Lighthouse screenshots**
- **1-page trade-off memo** using `memo_template.md`

---

## 7) Suggested Rubric (Fast)

- Correct migration of key components (40%)
- Accessibility & performance discussion with evidence (30%)
- Memo quality (clarity, context, recommendation) (30%)

Good luck — feel the trade-offs! 🚀

---

## 8) Stretch Goals
- MUI + RHF + Zod login variant → `src/MUI_Login_RHF_Zod.tsx` (install: react-hook-form, zod, @hookform/resolvers)
- AntD theme token tweak app → `src/App_antd_themed.tsx`
- See `STRETCH_GOALS.md` for tasks and rubric extensions.
