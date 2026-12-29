// Matches live GeoServer SLD `hazards_displacement_insar_yearly` on
// `hazards:hazards_displacement_insar_review` (1 in bins on `value_inches_min`,
// +/-1 in error range, diverging red-white-blue palette, confirmed-low diagonal hatch).
import type { Binding, StyleLayer } from '../../types';
import { buildInsarDisplacementLayers, type InsarBin } from '../../expressions/insar-displacement';

export const spec = {
    itemId: 'hazards_displacement_insar',
    render: 'yearly',
    kind: 'vector',
    assets: ['pmtiles'],
    title: 'Yearly Displacement',
    field: 'value_inches_min',
    sprite: 'styles/hazards_displacement_insar/sprite',
} satisfies Binding & { render: string; field: string; sprite: string };

const bins: readonly InsarBin[] = [
    { rule: 'below_-11', title: '< -11 in', color: '#C00000', zero: false, hi: -11 },
    { rule: '-11_to_-10', title: '-11 to -10 in', color: '#C61616', zero: false, lo: -11, hi: -10 },
    { rule: '-10_to_-9', title: '-10 to -9 in', color: '#CC2B2B', zero: false, lo: -10, hi: -9 },
    { rule: '-9_to_-8', title: '-9 to -8 in', color: '#D14141', zero: false, lo: -9, hi: -8 },
    { rule: '-8_to_-7', title: '-8 to -7 in', color: '#D75757', zero: false, lo: -8, hi: -7 },
    { rule: '-7_to_-6', title: '-7 to -6 in', color: '#DD6D6D', zero: false, lo: -7, hi: -6 },
    { rule: '-6_to_-5', title: '-6 to -5 in', color: '#E38282', zero: false, lo: -6, hi: -5 },
    { rule: '-5_to_-4', title: '-5 to -4 in', color: '#E99898', zero: false, lo: -5, hi: -4 },
    { rule: '-4_to_-3', title: '-4 to -3 in', color: '#EEAEAE', zero: false, lo: -4, hi: -3 },
    { rule: '-3_to_-2', title: '-3 to -2 in', color: '#F4C3C3', zero: false, lo: -3, hi: -2 },
    { rule: '-2_to_-1', title: '-2 to -1 in', color: '#FAD9D9', zero: false, lo: -2, hi: -1 },
    { rule: 'excluded', title: '-1 to 1 in (excluded)', color: '#FFFFFF', zero: true, lo: -1, hi: 1 },
    { rule: '1_to_2', title: '1 to 2 in', color: '#D9D9FA', zero: false, lo: 1, hi: 2 },
    { rule: '2_to_3', title: '2 to 3 in', color: '#C1C1F4', zero: false, lo: 2, hi: 3 },
    { rule: '3_to_4', title: '3 to 4 in', color: '#A9A9ED', zero: false, lo: 3, hi: 4 },
    { rule: '4_to_5', title: '4 to 5 in', color: '#9191E7', zero: false, lo: 4, hi: 5 },
    { rule: '5_to_6', title: '5 to 6 in', color: '#7979E0', zero: false, lo: 5, hi: 6 },
    { rule: '6_to_7', title: '6 to 7 in', color: '#6060DA', zero: false, lo: 6, hi: 7 },
    { rule: '7_to_8', title: '7 to 8 in', color: '#4848D3', zero: false, lo: 7, hi: 8 },
    { rule: '8_to_9', title: '8 to 9 in', color: '#3030CD', zero: false, lo: 8, hi: 9 },
    { rule: '9_to_10', title: '9 to 10 in', color: '#1818C6', zero: false, lo: 9, hi: 10 },
    { rule: 'above_10', title: '> 10 in', color: '#0000C0', zero: false, lo: 10 },
];

const layers: StyleLayer[] = buildInsarDisplacementLayers('hazards_displacement_insar-yearly', bins, {
    includeNoData: true,
});

export default layers;
