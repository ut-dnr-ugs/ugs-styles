/**
 * CCS wells with formation tops, symbolized like the DOGM well map. See expressions/ogm-wells.ts.
 * This layer has no dir_* flags, so every oil and gas well draws the vertical symbol.
 */
import type { Binding, StyleLayer } from '../../types';
import type { SpriteRecipe } from '../../sprites';
import { ogmWellLayers, ogmWellLegend, ogmWellSprite } from '../../expressions/ogm-wells';

export const spec = {
    itemId: 'enmin_ccs_wells_formation',
    render: 'default',
    kind: 'vector',
    assets: ['pmtiles'],
    title: 'Wells Database',
    field: 'welltype_name',
    sprite: 'styles/enmin_ccs_wells_formation/sprite',
    legend: ogmWellLegend,
} satisfies Binding & { render: string; field: string; sprite: string };

export const sprite: SpriteRecipe = ogmWellSprite;

const layers: StyleLayer[] = ogmWellLayers('enmin_ccs_wells_formation', 'welltype_name', false);
export default layers;
