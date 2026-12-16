/**
 * DOGM well symbology, shared by every wells layer that carries the DOGM well types: every well
 * draws at every zoom. Below zoom 9 each well is a small circle in its commodity color. From zoom 9
 * each well gets its DOGM symbol: shape for function (and trajectory, where the layer has it),
 * color for commodity.
 *
 * The symbols are one layer per icon. A z9 tile in the Uinta Basin holds up to ~6,300 wells of one
 * icon but ~10,000 of one commodity, and MapLibre caps a symbol layer at 8,192 icons per tile.
 */
import type { ExpressionSpecification } from 'maplibre-gl';
import type { LegendShape, StyleLayer } from '../types';
import type { SpriteRecipe, WellGlyph } from '../sprites';
import { interpolateByZoom, matchByField, matchByValue } from './categorical';
import { OGM_WELL_CLASS, OGM_WELL_CLASSES, OGM_WELL_COLORS, OGM_WELL_LABELS, type OgmWellClass } from '../palettes/ogm-wells';

const SYMBOL_ZOOM = 9;
const CELL_PX = 40;   // gen-sprites cell size at 1x

// One marker diameter (px) by zoom for circles and icons, so the switch at SYMBOL_ZOOM keeps size
// and Esri, which reads a single size ramp, sizes both the same.
const DIAMETER: [number, number][] = [[4, 2], [7, 4], [9, 8], [13, 18], [16, 22]];
const CIRCLE: LegendShape = 'circle';

// Bottom to top: dry holes and odd types under the producing wells.
const ICONS: [string, OgmWellClass, WellGlyph][] = [
    ['other', 'other', 'ring'],
    ['dry', 'dry', 'crosshair'],
    ['source', 'source', 'ring'],
    ['disposal', 'disposal', 'triangle'],
    ['injection', 'injection', 'slash'],
    ['co2', 'co2', 'disc'],
    ['oil-v', 'oil', 'disc'],
    ['oil-d', 'oil', 'down'],
    ['oil-h', 'oil', 'diamond'],
    ['gas-v', 'gas', 'rays'],
    ['gas-d', 'gas', 'down'],
    ['gas-h', 'gas', 'diamond'],
];

const LEGEND_ICON: Record<OgmWellClass, string> = {
    gas: 'ogm-gas-v',
    oil: 'ogm-oil-v',
    injection: 'ogm-injection',
    disposal: 'ogm-disposal',
    source: 'ogm-source',
    co2: 'ogm-co2',
    dry: 'ogm-dry',
    other: 'ogm-other',
};

export const ogmWellLegend = OGM_WELL_CLASSES.map((c) => ({
    label: OGM_WELL_LABELS[c],
    color: OGM_WELL_COLORS[c],
    shape: CIRCLE,
    icon: LEGEND_ICON[c],
}));

export const ogmWellSprite: SpriteRecipe = {
    shape: 'well',
    values: { constant: ICONS.map(([name]) => name) },
    cells: () => ICONS.map(([name, cls, glyph]) => ({ names: [`ogm-${name}`], fill: OGM_WELL_COLORS[cls], glyph })),
};

// Horizontal / directional from the DOGM dir_* flags; a layer without them draws every well vertical.
const TRAJECTORY: ExpressionSpecification = [
    'case',
    ['==', ['coalesce', ['get', 'dir_horiz'], 'N'], 'Y'], 'h',
    ['==', ['coalesce', ['get', 'dir_direct'], 'N'], 'Y'], 'd',
    'v',
];

/** The circle layer and the per-icon symbol layers for a wells layer keyed on `field`. */
export function ogmWellLayers(id: string, field: string, hasTrajectory: boolean): StyleLayer[] {
    const wellClass = matchByField(field, OGM_WELL_CLASS, 'other');
    const icon: ExpressionSpecification = [
        'match',
        wellClass,
        'oil', hasTrajectory ? ['concat', 'oil-', TRAJECTORY] : 'oil-v',
        'gas', hasTrajectory ? ['concat', 'gas-', TRAJECTORY] : 'gas-v',
        wellClass,
    ];
    const icons = hasTrajectory ? ICONS : ICONS.filter(([name]) => !/-[dh]$/.test(name));
    return [
        {
            id: `${id}-circle`,
            type: 'circle',
            maxzoom: SYMBOL_ZOOM,
            paint: {
                'circle-color': matchByValue(wellClass, OGM_WELL_COLORS, OGM_WELL_COLORS.other),
                'circle-radius': interpolateByZoom(DIAMETER.map(([z, d]) => [z, d / 2])),
            },
        },
        ...icons.map(([name]): StyleLayer => ({
            id: `${id}-${name}`,
            type: 'symbol',
            minzoom: SYMBOL_ZOOM,
            filter: ['==', icon, name],
            layout: {
                'icon-image': `ogm-${name}`,
                'icon-size': interpolateByZoom(DIAMETER.map(([z, d]) => [z, d / CELL_PX])),
                'icon-allow-overlap': true,
                'icon-ignore-placement': true,
            },
        })),
    ];
}
