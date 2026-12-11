import { mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import ts from 'typescript';

const projectRoot = process.cwd();
const sourceRoot = resolve(projectRoot, 'src/js');
const outputRoot = resolve(projectRoot, 'dist/types');

rmSync(outputRoot, { recursive: true, force: true });
mkdirSync(outputRoot, { recursive: true });

const options = {
  allowJs: true,
  checkJs: false,
  declaration: true,
  emitDeclarationOnly: true,
  noEmitOnError: true,
  outDir: outputRoot,
  rootDir: sourceRoot,
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
  skipLibCheck: true,
  resolveJsonModule: true,
  allowSyntheticDefaultImports: true
};

const program = ts.createProgram({
  rootNames: [resolve(sourceRoot, 'index.js'), resolve(sourceRoot, 'authentication/index.js')],
  options
});
const diagnostics = ts.getPreEmitDiagnostics(program);
const errors = diagnostics.filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);
if (errors.length) {
  process.stderr.write(ts.formatDiagnosticsWithColorAndContext(errors, {
    getCurrentDirectory: ts.sys.getCurrentDirectory,
    getCanonicalFileName: (fileName) => fileName,
    getNewLine: () => ts.sys.newLine
  }));
  process.exitCode = 1;
} else {
  const result = program.emit();
  if (result.emitSkipped) {
    throw new Error('TypeScript declaration generation was skipped.');
  }
  console.log('Generated JavaScript declaration files in dist/types/.');
}
