// Bundles the extension into a single file (dist/extension.js)
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const production = process.argv.includes('--production');
const watch = process.argv.includes('--watch');

/**
 * The wizard library loads its webview page at runtime via __dirname/../pages.
 * In the bundle __dirname is dist/, so the pages have to live in <extension>/pages.
 */
function copyWizardPages() {
    const from = path.join(__dirname, 'node_modules', '@redhat-developer', 'vscode-wizard', 'pages');
    const to = path.join(__dirname, 'pages');
    fs.rmSync(to, { recursive: true, force: true });
    fs.cpSync(from, to, { recursive: true });
}

async function main() {
    fs.rmSync(path.join(__dirname, 'dist'), { recursive: true, force: true });
    copyWizardPages();

    const ctx = await esbuild.context({
        entryPoints: ['src/extension.ts'],
        bundle: true,
        format: 'cjs',
        platform: 'node',
        target: 'node20',
        outfile: 'dist/extension.js',
        external: ['vscode'],
        minify: production,
        sourcemap: !production,
        sourcesContent: false,
        logLevel: 'info'
    });

    if (watch) {
        await ctx.watch();
    } else {
        await ctx.rebuild();
        await ctx.dispose();
    }
}

main().catch(e => {
    console.error(e);
    process.exit(1);
});
