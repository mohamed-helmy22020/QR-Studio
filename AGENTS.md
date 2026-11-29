# AGENTS.md — working agreement for QR Studio

## Project in one paragraph

QR Studio is a **100% client-side** QR code generator built with React 19, Vite,
TypeScript and Tailwind CSS v4. QR rendering and styling come from
`qr-code-styling`; frames are composed by our own canvas/SVG export pipeline in
`src/lib/qr/`. There is no backend, no analytics, no accounts and no runtime
network access. Settings persist in `localStorage`.

## Commands

```bash
npm run dev        # Vite dev server on http://localhost:5173
npm run build      # tsc -b && vite build (must pass before finishing)
npm run preview    # serve dist/
npm run lint       # oxlint (0 errors expected)
npm run check:size # fails if any src .ts/.tsx file exceeds 100 lines
```

## Non-negotiable rules

1. **Split modules aggressively. This is the defining convention of this repo.**
   - **One exported component or function per file; one concern per module.**
   - **Hard limit: 100 lines per `src/**/*.{ts,tsx}` file**, comments and blank
     lines included. `npm run check:size` enforces it — a file at 101 lines is a
     bug, not a style preference.
   - Split by responsibility, not just by line count. A 60-line file that mixes
     validation with formatting still gets split.
   - If a file you touch is near the limit or gains a second responsibility,
     **split it in the same change**. Do not defer cleanup to a later commit.
   - No `utils.ts`, `helpers.ts`, `misc.ts` or grab-bag modules. Name modules
     after the single thing they do (`pickLogo.ts`, `renderSvg.ts`,
     `FrameLabel.tsx`).
   - Pure logic (geometry, validation, formatting, storage, serialization) goes
     in `src/lib/`; shared UI primitives go in `src/components/ui/`; feature
     subcomponents go in a lower-case folder such as `src/components/preview/`,
     `src/components/output/` or `src/components/template/`.
   - When splitting `foo.ts` into a folder, replace it with `foo/index.ts` that
     re-exports the same public API. Existing `from './foo'` imports must keep
     working. `index.ts` files re-export only — no logic in barrels.
   - Prefer small typed helpers and named constants over long inline blocks or
     magic numbers/strings.
   - Existing examples to copy: `components/ui/` (one control per file),
     `lib/qr/` (geometry, options, PNG, SVG, download, clipboard),
     `lib/config/` (guards, normalization, contrast), `lib/defaults/presets/`
     (one preset per file), `hooks/` (one state concern per hook).
2. **Stay client-only.** Do not add analytics, telemetry, remote fonts, remote
   images, CDN scripts, accounts, or API calls. All assets must be bundled or
   inlined. Logos and config are data URLs only.
3. **Do not introduce heavy dependencies.** No UI component libraries, icon
   packs or state managers; the app uses a tiny inline `Icon` set and React
   state. Any new dependency must be justified and preferably avoided.
4. **Keep exports working.** Any change to rendering must keep PNG and SVG
   downloads (including frames/labels) generating valid, decodable codes.
5. **Preserve accessibility.** Every control needs a label, keyboard access,
   visible focus, and appropriate ARIA (`role="switch"`, `role="alert"`,
   `aria-live`). Do not remove the skip link or reduced-motion handling.
6. **Preserve persistence behavior.** Config/theme changes must keep round-
   tripping through localStorage and JSON import/export. `normalizeConfig()` is
   the single gate for untrusted JSON — never bypass it.
7. **No silent failures.** Surface export/upload/clipboard errors in the UI.

## Architecture map

One directory per concern; every listed module stays under 100 lines.

- `src/App.tsx` — composition only: calls hooks and lays out the page.
- `src/hooks/` — one state concern per hook: config, toast, theme, QR export,
  clipboard config, shared-style import, debounce.
- `src/components/Preview.tsx` — preview shell; `components/preview/` owns the
  QR instance lifecycle, frame wrapper, empty state and warnings.
- `src/components/ContentEditor.tsx` — text/template switch; `content/` holds
  template-change logic and the two textareas; `TemplatePicker.tsx` and
  `TemplateForm.tsx` hold the content-type buttons and guided fields;
  `template/` holds one component per field type.
- `src/lib/templates/` — one module per payload type (Wi-Fi, vCard, email, SMS,
  geo, event) plus definitions and normalization. Builders are pure functions.
- `src/lib/qr/` — geometry, qr-code-styling options, PNG/SVG composition,
  download and clipboard helpers. All new export math belongs here or in a new
  focused module; `index.ts` is the public API.
- `src/lib/config/` — guards, validation/normalization, contrast and logo risk
  checks. `normalizeConfig()` is the untrusted-JSON gate.
- `src/lib/share/` — style-only share-link encoding/decoding. Links deliberately
  exclude QR content and template so URLs never leak payload data.
- `src/lib/defaults/` — default config, inline brand logo, one preset per file.
- `src/lib/content.ts` — content length limit and helpers.
- `src/lib/color.ts` — hex color validation used by editable color fields.
- `src/lib/logo.ts` — logo file validation and data-URL reading.
- `src/lib/storage.ts` — safe localStorage access and quota fallback.
- `src/components/ui.tsx` is intentionally **a folder**: `components/ui/`
  contains one primitive per file (`Section`, `Field`, `Button`, `ColorField`, …)
  and an `index.ts` barrel. Import from `./ui` as before.
- `src/components/*Section.tsx` — thin panel shells; their distinct controls
  live in lower-case folders (`colors/`, `dots/`, `frame/`, `logo/`, `output/`).

## Styling

- Tailwind CSS v4 with semantic tokens defined in `src/index.css`
  (`bg-surface`, `text-ink`, `text-muted`, `border-line`, `bg-brand`, …).
- Do **not** hardcode light/dark colors in components. Use the tokens so the UI
  theme toggle keeps working.
- Dark mode is applied via the `.dark` class on `<html>` and a custom
  `dark` variant, not by `prefers-color-scheme` inside components.
- The QR image theme is independent of the UI theme; never tie QR colors to the
  UI theme.
- CSS output is generated by scanning source text for class names. Avoid writing
  class-like words in comments, or unused utilities appear in the bundle.

## Verification checklist

Before reporting a change as done:

1. `npm run build` passes.
2. `npm run lint` passes (the three pre-existing `set-state-in-effect` warnings
   are acceptable but note them).
3. `npm run check:size` passes. If a file fails, split it before finishing.
4. Interact with the affected control in the dev preview.
5. If rendering/export changed, generate a PNG (and SVG when relevant) and
   confirm it decodes to the expected content. A separate QR decoder in dev
   (`npm i --no-save --no-package-lock jsqr`, then load it from the page) works
   well; remove it afterwards.
6. If sharing changed, round-trip a link and confirm the recipient's content is
   preserved while the shared style is applied.
7. Check the 390px layout for horizontal overflow when changing layout.

See `DESIGN.md` for visual and interaction design details.
