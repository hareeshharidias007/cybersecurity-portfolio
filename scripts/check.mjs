import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { strict as assert } from 'node:assert';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const required = ['index.html', 'style.css', 'app.js', 'Hareesh_Haridas_CV.pdf'];
for (const name of required) {
  const path = resolve(dist, name);
  assert.ok(existsSync(path) && statSync(path).size > 0, 'Missing/empty file: ' + name);
}
const html = readFileSync(resolve(dist, 'index.html'), 'utf8');
const js = readFileSync(resolve(dist, 'app.js'), 'utf8');
for (const name of required.slice(1)) assert.ok(html.includes(name), 'Missing HTML reference: ' + name);
const pdf = readFileSync(resolve(dist, 'Hareesh_Haridas_CV.pdf'));
assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', 'CV is not a PDF');
assert.ok(html.includes('linkedin.com/in/hareeshharidas786/'), 'LinkedIn link missing');
assert.ok(html.includes('mailto:hareeshharidas747@gmail.com'), 'Contact email missing');
assert.ok(html.includes('not a live threat-intelligence feed'), 'Threat-map disclaimer missing');
assert.ok(js.includes('projects=') && js.includes('runCommand'), 'Portfolio functionality missing');
execFileSync(process.execPath, ['--check', resolve(dist,'app.js')], { stdio: 'inherit' });
console.log('Portfolio checks passed. Static deployment directory: dist/');
