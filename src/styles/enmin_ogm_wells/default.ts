/** Oil and gas wells, symbolized like the DOGM well map. See expressions/ogm-wells.ts. */
import type { Binding, StyleLayer } from '../../types';
import type { SpriteRecipe } from '../../sprites';
import { ogmWellLayers, ogmWellLegend, ogmWellSprite } from '../../expressions/ogm-wells';

export const spec = {
    itemId: 'enmin_ogm_wells',
    render: 'default',
    kind: 'vector',
    assets: ['pmtiles'],
    title: 'Oil and gas wells',
    field: 'welltype',
    sprite: 'styles/enmin_ogm_wells/sprite',
    legend: ogmWellLegend,
} satisfies Binding & { render: string; field: string; sprite: string };

export const sprite: SpriteRecipe = ogmWellSprite;

const layers: StyleLayer[] = ogmWellLayers('enmin_ogm_wells', 'welltype', true);
export default layers;
