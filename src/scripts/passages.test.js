import test from 'node:test';
import assert from 'node:assert/strict';
import { passages } from './passages.js';

const html = '<p>Text.</p><figure><p>Second</p></figure>\n<h2 id="s">2. The <em>well</em></h2><p>We’re there.</p><section data-footnotes>End.</section>';
const open = { before: '' };

test('keeps the original source, including figures, emphasis, links and notes', () => {
  const parts = passages(html, [open, {before: '2. The well'}, {before: "We\'re there"}]);
  assert.equal(parts.map(p => p.html).join(''), html);
  assert.match(parts[1].html, /^<h2 id="s">/);
  assert.match(parts[2].html, /^<p>We/);
});

test('a passage keeps the heading that introduces its first paragraph', () => {
  const parts = passages(html, [open, { before: 'We' }]);
  assert.match(parts[1].html, /^<h2 id="s">/);
});

test('rejects missing, nested, ambiguous or out-of-order anchors', () => {
  assert.throws(() => passages(html, []));
  assert.throws(() => passages(html, [open, { before: 'Second' }]));
  assert.throws(() => passages(html + html, [open, { before: '2. The well' }]));
  assert.throws(() => passages(html, [open, { before: 'We' }, { before: '2. The' }]));
});
