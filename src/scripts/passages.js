import { parseFragment } from 'parse5';

function text(node) {
  return node.value ?? (node.childNodes ?? []).map(text).join('');
}
function words(s) {
  return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

// Split only between top-level blocks. Slice the original HTML so Markdown IDs,
// note links, raw figures, tables and inline formatting survive byte for byte.
export function passages(html, plates) {
  if (!plates?.length || plates[0].before !== '') throw new Error('Missing opening plate');
  const elements = parseFragment(html, { sourceCodeLocationInfo: true }).childNodes
    .filter(node => node.tagName);
  const blocks = elements.map((node, i) => ({
    tag: node.tagName, label: words(text(node)), offset: node.sourceCodeLocation.startOffset,
    previous: elements[i - 1]
  })).filter(b => ['p', 'h2', 'h3'].includes(b.tag));
  const offsets = [0];
  for (const { before } of plates.slice(1)) {
    const prefix = words(before);
    const matches = blocks.filter(b => b.label.startsWith(prefix));
    if (!prefix || matches.length !== 1 || matches[0].offset <= offsets.at(-1)) {
      throw new Error(`Plate needs a unique, in-order paragraph or heading: ${before}`);
    }
    // Keep an immediately preceding heading with its opening paragraph.
    const { tag, offset, previous } = matches[0];
    const start = previous?.sourceCodeLocation.startOffset;
    offsets.push(tag === 'p' && ['h2', 'h3'].includes(previous?.tagName) &&
      start > offsets.at(-1) ? start : offset);
  }
  return plates.map((plate, i) => ({
    ...plate, html: html.slice(offsets[i], offsets[i + 1])
  }));
}
