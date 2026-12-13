import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp, adjustContrastBrightness, getDrawBounds } from '../src/utils/ax_image_filters.js';
import { buildSvgFromBinaryGrid } from '../src/utils/ax_image_transforms.js';

test('clamp constrains values to [min, max]', () => {
  assert.equal(clamp(-10, 0, 255), 0);
  assert.equal(clamp(300, 0, 255), 255);
  assert.equal(clamp(128, 0, 255), 128);
});

test('adjustContrastBrightness preserves midpoint and scales contrast', () => {
  assert.equal(adjustContrastBrightness(128, 1.5, 0), 128);
  assert.equal(adjustContrastBrightness(128, 1, 20), 148);
  assert.equal(adjustContrastBrightness(250, 2, 50), 255);
});

test('getDrawBounds fits landscape image inside portrait canvas', () => {
  const bounds = getDrawBounds(2000, 1000, 1000, 1400, 0, 0, 1, 'fit');
  assert.equal(bounds.drawW, 1000);
  assert.equal(bounds.drawH, 500);
  assert.equal(bounds.finalX, 0);
  assert.equal(bounds.finalY, 450);
});

test('getDrawBounds fills target when fitMode is fill', () => {
  const bounds = getDrawBounds(2000, 1000, 1000, 1400, 0, 0, 1, 'fill');
  assert.equal(bounds.drawH, 1400);
  assert.equal(bounds.drawW, 2800);
});

test('buildSvgFromBinaryGrid merges horizontal runs into compact SVG rects', () => {
  const grid = new Uint8Array([
    1, 1, 0, 1,
    0, 1, 1, 0
  ]);
  const svg = buildSvgFromBinaryGrid(grid, 4, 2, '#000000');
  assert.match(svg, /viewBox="0 0 4 2"/);
  assert.match(svg, /<rect x="0" y="0" width="2" height="1"\/>/);
  assert.match(svg, /<rect x="3" y="0" width="1" height="1"\/>/);
  assert.match(svg, /<rect x="1" y="1" width="2" height="1"\/>/);
});
