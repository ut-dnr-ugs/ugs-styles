import type { ExpressionSpecification, FilterSpecification } from 'maplibre-gl';
import type { StyleLayer } from '../types';
import { interpolateByZoom } from './categorical';

export type InsarBin = {
    rule: string;
    title: string;
    color: string;
    zero: boolean;
    lo?: number;
    hi?: number;
};

const VALUE_FIELD: ExpressionSpecification = ['get', 'value_inches_min'];

const CONFIRMED_LOW_FILTER: FilterSpecification = [
    'all',
    [
        'any',
        ['==', ['downcase', ['to-string', ['get', 'data_qual']]], 'low'],
        ['==', ['downcase', ['to-string', ['get', 'data_qual']]], 'very low'],
    ],
    ['==', ['get', 'independent_confirmation'], true],
];

const HATCH_OPACITY = interpolateByZoom([[6, 0.5], [10, 0.75], [14, 0.9]]);

const IS_NUMBER: ExpressionSpecification = ['==', ['typeof', VALUE_FIELD], 'number'];

function filterForBin({ lo, hi }: InsarBin): FilterSpecification {
    if (lo === undefined && hi !== undefined) return ['all', IS_NUMBER, ['<', VALUE_FIELD, hi]];
    if (hi === undefined && lo !== undefined) return ['all', IS_NUMBER, ['>=', VALUE_FIELD, lo]];
    if (lo !== undefined && hi !== undefined) return ['all', IS_NUMBER, ['>=', VALUE_FIELD, lo], ['<', VALUE_FIELD, hi]];
    throw new Error('InSAR displacement bin needs at least one bound');
}

/**
 * Build fill + outline layers for an InSAR displacement render (`hazards_displacement_insar`),
 * plus an optional null-value fallback and the diagonal-hatch overlay for independently confirmed
 * low-quality contours (matching GeoServer SLD `hazards_displacement_insar_*`).
 */
export function buildInsarDisplacementLayers(
    prefix: string,
    bins: readonly InsarBin[],
    opts?: { includeNoData?: boolean },
): StyleLayer[] {
    const layers: StyleLayer[] = bins.flatMap((bin, i): StyleLayer[] => {
        const metadata = { 'ugs:rule': bin.rule, 'ugs:title': bin.title, 'ugs:zero': bin.zero };
        const filter = filterForBin(bin);
        return [
            {
                id: `${prefix}-${i * 2}`,
                type: 'fill',
                metadata,
                paint: { 'fill-color': bin.color, 'fill-opacity': 0.85 },
                filter,
            },
            {
                id: `${prefix}-${i * 2 + 1}`,
                type: 'line',
                metadata,
                paint: bin.zero
                    ? { 'line-color': '#cccccc', 'line-width': 0.5 }
                    : { 'line-color': '#444444', 'line-width': 0.3 },
                filter,
            },
        ];
    });

    if (opts?.includeNoData) {
        const noDataFilter: FilterSpecification = [
            'any',
            ['!', ['has', 'value_inches_min']],
            ['==', VALUE_FIELD, null],
        ];
        layers.push(
            {
                id: `${prefix}-nodata-fill`,
                type: 'fill',
                paint: { 'fill-color': '#D9D9D9', 'fill-opacity': 0.85 },
                filter: noDataFilter,
            },
            {
                id: `${prefix}-nodata-line`,
                type: 'line',
                paint: { 'line-color': '#cccccc', 'line-width': 0.5 },
                filter: noDataFilter,
            },
        );
    }

    layers.push({
        id: `${prefix}-hatch-confirmed-low`,
        type: 'fill',
        filter: CONFIRMED_LOW_FILTER,
        paint: {
            'fill-pattern': 'slash-confirmed-low',
            'fill-opacity': HATCH_OPACITY,
        },
    });

    return layers;
}
