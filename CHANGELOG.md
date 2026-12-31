# remarkable-seo changelog

## 1.1.2 - Dec 31, 2026

### Fix

- TypeScript: `import remarkableSeo from 'remarkable-seo'` type-checks. The types declared a named export, but the package exports the plugin itself.

### Maintenance

- The package links to its page on trunkcode.com.
- CI, releases (npm trusted publishing), Dependabot and community files now come from `trunkcode/npm-package-tools`, replacing Travis CI and AppVeyor.
- Tests moved to Node.js's built-in test runner, and type tests run in CI.
- Requires Node.js 18 or newer.
