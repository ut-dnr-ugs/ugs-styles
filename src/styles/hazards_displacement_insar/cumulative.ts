// Matches live GeoServer SLD `hazards_displacement_insar_cumulative` on
// `hazards:hazards_displacement_insar_review` (2 in bins on `value_inches_min`,
// +/-1 in error range, diverging red-white-blue palette, confirmed-low diagonal hatch).
import type { Binding, StyleLayer } from '../../types';
import type { SpriteRecipe } from '../../sprites';
import { buildInsarDisplacementLayers, type InsarBin } from '../../expressions/insar-displacement';

export const spec = {
    itemId: 'hazards_displacement_insar',
    render: 'cumulative',
    kind: 'vector',
    assets: ['pmtiles'],
    title: 'Cumulative Displacement',
    field: 'value_inches_min',
    sprite: 'styles/hazards_displacement_insar/sprite',
} satisfies Binding & { render: string; field: string; sprite: string };

export const sprite: SpriteRecipe = {
    shape: 'slash',
    values: { constant: ['confirmed-low'] },
    cells: () => [{ names: ['slash-confirmed-low'], stroke: '#222222' }],
};

const bins: readonly InsarBin[] = [
    { rule: 'class_1', title: '< -13 in', color: '#C00000', zero: false, hi: -13 },
    { rule: 'class_2', title: '-13 – -11 in', color: '#CA2424', zero: false, lo: -13, hi: -11 },
    { rule: 'class_3', title: '-11 – -9 in', color: '#D34848', zero: false, lo: -11, hi: -9 },
    { rule: 'class_4', title: '-9 – -7 in', color: '#DD6C6C', zero: false, lo: -9, hi: -7 },
    { rule: 'class_5', title: '-7 – -5 in', color: '#E79191', zero: false, lo: -7, hi: -5 },
    { rule: 'class_6', title: '-5 – -3 in', color: '#F0B5B5', zero: false, lo: -5, hi: -3 },
    { rule: 'class_7', title: '-3 – -1 in', color: '#FAD9D9', zero: false, lo: -3, hi: -1 },
    { rule: 'Zero', title: '-1 – 1 in (within uncertainty)', color: '#FFFFFF', zero: true, lo: -1, hi: 1 },
    { rule: 'class_9', title: '1 – 3 in', color: '#D9D9FA', zero: false, lo: 1, hi: 3 },
    { rule: 'class_10', title: '3 – 5 in', color: '#A3A3EC', zero: false, lo: 3, hi: 5 },
    { rule: 'class_11', title: '5 – 7 in', color: '#6C6CDD', zero: false, lo: 5, hi: 7 },
    { rule: 'class_12', title: '7 – 9 in', color: '#3636CE', zero: false, lo: 7, hi: 9 },
    { rule: 'class_13', title: '> 9 in', color: '#0000C0', zero: false, lo: 9 },
];

const layers: StyleLayer[] = buildInsarDisplacementLayers('hazards_displacement_insar-cumulative', bins);

export default layers;
