import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ogmWellLegend, ogmWellSprite } from './expressions/ogm-wells';

void test('every OGM legend icon is a cell on the baked sprite sheet', () => {
    const names = new Set(ogmWellSprite.cells([]).flatMap((c) => c.names));
    for (const e of ogmWellLegend) assert.ok(names.has(e.icon), `${e.label}: ${e.icon}`);
    assert.equal(ogmWellLegend.find((e) => e.label.startsWith('Oil'))?.icon, 'ogm-oil-v');
});
