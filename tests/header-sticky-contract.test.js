import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const styles = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const landingStyles = readFileSync(new URL('../src/landing/landing.css', import.meta.url), 'utf8');

test('workspace header remains sticky without overflow-created scroll containers', () => {
  assert.match(styles, /\.top\s*\{[^}]*position:\s*sticky;[^}]*top:\s*0/);
  assert.match(styles, /html\s*\{\s*overflow-x:\s*clip\s*\}/);
  assert.match(styles, /body\s*\{[^}]*overflow-x:\s*clip/);
  assert.doesNotMatch(styles, /(?:html|body)\s*\{[^}]*overflow-x:\s*hidden/);
});

test('public landing navigation remains sticky', () => {
  assert.match(landingStyles, /\.lnav2\s*\{[^}]*position:\s*sticky;[^}]*top:\s*0/);
});
