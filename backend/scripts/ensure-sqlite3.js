#!/usr/bin/env node
const { existsSync } = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const sqlite3Pkg = path.join(projectRoot, 'node_modules', 'sqlite3');
const binary = path.join(sqlite3Pkg, 'build', 'Release', 'node_sqlite3.node');

if (!existsSync(sqlite3Pkg)) {
  process.exit(0);
}

if (existsSync(binary)) {
  process.exit(0);
}

console.log('[ensure-sqlite3] native binary missing, building from source...');
try {
  execSync('npx --yes node-gyp configure build', {
    cwd: sqlite3Pkg,
    stdio: 'inherit',
  });
} catch (err) {
  console.error('[ensure-sqlite3] build failed:', err.message);
  process.exit(1);
}
