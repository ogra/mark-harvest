# Changes

## 0.1.2

### Features

- Added a "Download as Markdown" button to the popup (`popup.html`, `src/popup/popup.ts`).
  - The button is disabled until content has been harvested successfully.
  - After a harvest, the Markdown (including the optional prefix/suffix) is stored as a Blob URL
    and can be saved as a `.md` file named `clip_<ISO timestamp>.md`.
  - The previous Blob URL is revoked whenever a new harvest completes.
  - Clipboard copying behaves as before.

### Chore

- Bumped the version to `0.1.2` in `package.json` and `public/manifest.json`.
- `.gitignore`: added `*.crx` and `*.pem` (Chrome extension package and signing key files).
- Reformatted `popup.html` and `src/popup/popup.ts` (Prettier style: double quotes, trailing commas,
  re-indentation). No functional changes besides the download feature.

## 0.1.1

### Dependencies

- Updated dev dependencies:
  - `@types/chrome`: `^0.1.40` → `^0.3.9`
  - `jsdom`: `^29.0.2` → `^31.0.1`
  - `typescript`: `^6.0.2` → `^7.0.2`
  - `vite`: `^8.0.8` → `^8.4.1`
  - `vitest`: `^4.1.4` → `^5.1.2`
- Updated dependency:
  - `turndown`: `^7.2.4` → `^7.2.5`
- Pinned the package manager via the `packageManager` field (pnpm) and added `pnpm-workspace.yaml`
  (`minimumReleaseAgeExclude` for `vite@8.4.1`).

### Build

- `vite.config.ts`: replaced `__dirname`, which is no longer supported in this ES module setup,
  with `import.meta.dirname`.

### Tests

- `tests/Converter.test.ts`: updated the expected URL line to match the new output format, where
  URLs are enclosed in angle brackets (`URL: <https://example.com>`).
- Reformatted test and config files to use double quotes and trailing commas.
