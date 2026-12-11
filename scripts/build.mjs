import { build, transform } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { gzipSync, brotliCompressSync } from 'node:zlib';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const banner = `/*! Omorphia v${pkg.version} | MIT | https://github.com/aabhro/Omorphia */`;
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/css', { recursive: true });
const read = (file) => readFileSync(`src/css/${file}.css`, 'utf8');
const order = ['tokens', 'base', 'button', 'forms', 'nav', 'nav-components', 'feedback', 'containers', 'advanced', 'advanced-components', 'data-components', 'workflow-components', 'overlays', 'oauth'];
const authenticationStyles = readFileSync('src/css/authentication.css', 'utf8');
const all = [...order.map(read), authenticationStyles].join('\n');
writeFileSync('dist/omorphia.min.css', `${banner}\n${(await transform(all, { loader: 'css', minify: true })).code}`);
const core = ['tokens', 'base'].map(read).join('\n');
writeFileSync('dist/css/core.min.css', `${banner}\n${(await transform(core, { loader: 'css', minify: true })).code}`);
for (const module of order.slice(2)) {
  writeFileSync(`dist/css/${module}.min.css`, `${banner}\n${(await transform(read(module), { loader: 'css', minify: true })).code}`);
}
writeFileSync('dist/css/authentication.min.css', `${banner}\n${(await transform(authenticationStyles, { loader: 'css', minify: true })).code}`);
const common = { bundle: true, banner: { js: banner }, define: { __VERSION__: JSON.stringify(pkg.version) }, target: ['es2022'], legalComments: 'none' };
await build({ ...common, entryPoints: ['src/js/index.js'], format: 'iife', globalName: 'Omorphia', outfile: 'dist/omorphia.min.js', minify: true });
await build({ ...common, entryPoints: ['src/js/index.js'], format: 'esm', outfile: 'dist/omorphia.esm.min.js', minify: true });
function sourceModules(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const path = join(directory, entry.name);
      return entry.isDirectory() ? sourceModules(path) : [path];
    })
    .filter((path) => path.endsWith('.js'))
    .sort();
}

const coreModules = sourceModules('src/js/core');
const components = sourceModules('src/js/components');
const discoveredAuthModules = sourceModules('src/js/authentication');
const authOrder = [
  'src/js/authentication/shared.js',
  'src/js/authentication/controls.js',
  'src/js/authentication/inputs/email-input.js',
  'src/js/authentication/inputs/username-input.js',
  'src/js/authentication/inputs/otp-input.js',
  'src/js/authentication/methods/oauth.js',
  'src/js/authentication/methods/passkey.js',
  'src/js/authentication/methods/magic-link.js',
  'src/js/authentication/methods/totp.js',
  'src/js/authentication/methods/recovery-codes.js',
  'src/js/authentication/security/password-strength.js',
  'src/js/authentication/security/session-manager.js',
  'src/js/authentication/security/device-manager.js',
  'src/js/authentication/security/login-history.js',
  'src/js/authentication/flows/login.js',
  'src/js/authentication/flows/signup.js',
  'src/js/authentication/flows/password-reset.js',
  'src/js/authentication/flows/email-verification.js',
  'src/js/authentication/flows/account-recovery.js',
  'src/js/authentication/flows/two-factor.js'
];
const authModules = [
  ...authOrder.filter((path) => discoveredAuthModules.includes(path)),
  ...discoveredAuthModules.filter((path) => !authOrder.includes(path))
];
await build({ ...common, entryPoints: [...coreModules, ...components, ...authModules, 'src/js/icons.js'], format: 'esm', splitting: true, outdir: 'dist/esm', chunkNames: 'chunks/[name]-[hash]', minify: true });
const sri = {};
for (const file of ['omorphia.min.css', 'omorphia.min.js', 'omorphia.esm.min.js']) {
  sri[file] = 'sha384-' + createHash('sha384').update(readFileSync(`dist/${file}`)).digest('base64');
}
for (const file of readdirSync('dist/css').filter((name) => name.endsWith('.min.css'))) {
  const path = `css/${file}`;
  sri[path] = 'sha384-' + createHash('sha384').update(readFileSync(`dist/${path}`)).digest('base64');
}
writeFileSync('dist/sri.json', JSON.stringify({ name: 'Omorphia', version: pkg.version, files: sri }, null, 2) + '\n');
const measure = (file) => {
  const bytes = readFileSync(file);
  return { bytes: bytes.length, gzip: gzipSync(bytes).length, brotli: brotliCompressSync(bytes).length };
};
const metrics = {
  version: pkg.version,
  files: {
    css: measure('dist/omorphia.min.css'),
    javascript: measure('dist/omorphia.min.js'),
    module: measure('dist/omorphia.esm.min.js')
  }
};
writeFileSync('dist/metrics.json', `${JSON.stringify(metrics, null, 2)}\n`);
const kb = file => (readFileSync(file).length / 1024).toFixed(1) + ' kB';
console.log(`built Omorphia v${pkg.version}  css ${kb('dist/omorphia.min.css')}  js ${kb('dist/omorphia.min.js')}`);

