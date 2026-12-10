# Development Guide for Symcon Form Helper

## Project Structure

- `src/` – Extension source code (TypeScript)
- `scripts/` – (pre)Build scripts
- `esbuild.js` – bundles the extension into `dist/extension.js`
- `pages/` – wizard webview pages, copied from `node_modules` during the build (not in git)
- `resources/` – Webview resources (styles, fonts, images)
- `doc/` – Documentation files (screenshots etc.)
- `translations.ts` – Localized UI strings
- `icons.ts` – Icon assoziation of elements
- `items.ts` – Field and element definitions
- `settings.ts` – Render field settings
- `translations.ts` – Language translations

## Scripts

- `npm install` – install dependencies
- `npm run check-types` – type check only (`tsc --noEmit`)
- `npm run compile` – type check + bundle with esbuild (with source map)
- `npm run watch` – bundle in watch mode (no type check)
- `npm run lint` – run ESLint on `src/`
- `npm run vscode:prepublish` – type check + minified production bundle (run automatically by `vsce package`)
- `npm run build:elements-css` – create elements-lite.css
- `npm run build:codicons-css` – create codicons.css and codicons.ttf
- `npx vsce package -o vsix/forminator-<version>.vsix` – create `.vsix` file

## Bundling

The extension is bundled with [esbuild](https://esbuild.github.io/) (`esbuild.js`) into a single file `dist/extension.js`.
All runtime dependencies (handlebars, vscode-wizard, …) are part of the bundle, only `vscode` stays external.
Therefore `node_modules/` is **not** shipped in the `.vsix` (see `.vscodeignore`).

Exception: `@redhat-developer/vscode-wizard` loads its webview page at runtime from `__dirname/../pages`.
`esbuild.js` copies `node_modules/@redhat-developer/vscode-wizard/pages` to `pages/` on every build (ignored by git).

If a new dependency is added, check whether it reads files from disk at runtime (`__dirname`, `fs.readFileSync`, `require.resolve`).
Such files are not seen by esbuild and must be copied like the wizard pages.

## Testing the Extension

`Run Extension` (F5) is fine for debugging, but it runs from the project folder where the complete `node_modules/` is available.
**An F5 test does not prove that the published package works.** Always test the installed `.vsix` before publishing.

### Release checklist

1. `npm run lint` – no errors
2. Version bumped in `package.json` (+ `npm install --package-lock-only`), README badge and `CHANGELOG.md`
3. Build the package: `npx vsce package -o vsix/forminator-<version>.vsix`
   - check the file list: no `node_modules/`, `src/` or dev files; `dist/extension.js`, `pages/`, `resources/`, `l10n/` present
4. Install it: `code --install-extension vsix/forminator-<version>.vsix --force`
5. Reload the window (*Developer: Reload Window*) and check *Help → Toggle Developer Tools → Console* for errors
6. Test all features with the installed extension:
   - [ ] Project wizard (pages render, project is created and opened)
   - [ ] Module wizard (incl. base class selection depending on the library version)
   - [ ] Form sidebar: insert elements into `form.json`
   - [ ] Live preview of a `module.html`
   - [ ] Add translation (`locale.json`)
   - [ ] Registrations (`RegisterProperty...`)
   - [ ] Update build information (`library.json`)
   - [ ] Assign splitter (`module.json`)
   - [ ] Create tile visualization
   - [ ] German UI texts (menus, settings, messages)
7. Commit, tag (`v<version>-patch|feature`) and push
8. Publish (see below)

To go back to the Marketplace version: uninstall the extension and install it again from the Marketplace.

## Publishing

1. Install [vsce](https://code.visualstudio.com/api/working-with-extensions/publishing-extension) CLI.
2. Run `npx vsce login <publisher>`
3. Run `npx vsce publish`

You’ll need a verified publisher and a valid PAT (personal access token).

