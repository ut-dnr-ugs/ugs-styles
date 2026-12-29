// Matches live GeoServer SLD `hazards_displacement_insar_velocity` on
// `hazards:hazards_displacement_insar_review` (0.3 in/year bins on `value_inches_min`,
// +/-0.3 in/year error range, diverging red-white-blue palette, confirmed-low diagonal hatch).
import type { Binding, StyleLayer } from '../../types';
import { buildInsarDisplacementLayers, type InsarBin } from '../../expressions/insar-displacement';

export const spec = {
    itemId: 'hazards_displacement_insar',
    render: 'velocity',
    kind: 'vector',
    assets: ['pmtiles'],
    title: 'Vertical Displacement Rate',
    field: 'value_inches_min',
    sprite: 'styles/hazards_displacement_insar/sprite',
} satisfies Binding & { render: string; field: string; sprite: string };

const bins: readonly InsarBin[] = [
    { rule: 'class_1', title: '< -2.7 in/year', color: '#C00000', zero: false, hi: -2.7 },
    { rule: 'class_2', title: '-2.7 – -2.4 in/year', color: '#C71B1B', zero: false, lo: -2.7, hi: -2.4 },
    { rule: 'class_3', title: '-2.4 – -2.1 in/year', color: '#CE3636', zero: false, lo: -2.4, hi: -2.1 },
    { rule: 'class_4', title: '-2.1 – -1.8 in/year', color: '#D65151', zero: false, lo: -2.1, hi: -1.8 },
    { rule: 'class_5', title: '-1.8 – -1.5 in/year', color: '#DD6C6C', zero: false, lo: -1.8, hi: -1.5 },
    { rule: 'class_6', title: '-1.5 – -1.2 in/year', color: '#E48888', zero: false, lo: -1.5, hi: -1.2 },
    { rule: 'class_7', title: '-1.2 – -0.9 in/year', color: '#ECA3A3', zero: false, lo: -1.2, hi: -0.9 },
    { rule: 'class_8', title: '-0.9 – -0.6 in/year', color: '#F3BEBE', zero: false, lo: -0.9, hi: -0.6 },
    { rule: 'class_9', title: '-0.6 – -0.3 in/year', color: '#FAD9D9', zero: false, lo: -0.6, hi: -0.3 },
    { rule: 'Zero', title: '-0.3 – 0.3 in/year (within error)', color: '#FFFFFF', zero: true, lo: -0.3, hi: 0.3 },
    { rule: 'class_10', title: '0.3 – 0.6 in/year', color: '#D9D9FA', zero: false, lo: 0.3, hi: 0.6 },
    { rule: 'class_11', title: '0.6 – 0.9 in/year', color: '#BEBEF3', zero: false, lo: 0.6, hi: 0.9 },
    { rule: 'class_12', title: '> 0.9 in/year', color: '#A3A3EC', zero: false, lo: 0.9 },
];

const layers: StyleLayer[] = buildInsarDisplacementLayers('hazards_displacement_insar-velocity', bins);

export default layers;
