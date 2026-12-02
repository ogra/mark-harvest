# Changes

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
