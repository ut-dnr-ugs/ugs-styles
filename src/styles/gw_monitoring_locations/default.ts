/**
 * Well & Spring Locations — categorized by `locationtype` (Wells vs Springs).
 *
 * Matches the legacy Groundwater Monitoring Portal symbology (gwportal.geology.utah.gov):
 * - Wells: Red (#FF0000) circle with white outline.
 * - Springs: Blue (#0000FF) circle with white outline.
 * - Other monitoring types: Neutral grey (#6B7280) circle with white outline.
 */
import type { Binding, StyleLayer } from '../../types';
import { matchByField } from '../../expressions/categorical';

const WELL_COLOR = '#FF0000';
const SPRING_COLOR = '#0000FF';
const OTHER_COLOR = '#6B7280';
const STROKE_COLOR = '#FFFFFF';

export const spec = {
    itemId: 'gw_monitoring_locations',
    render: 'default',
    kind: 'vector',
    assets: ['pmtiles'],
    title: 'Well & Spring Locations',
    field: 'locationtype',
    legend: [
        { label: 'Wells', color: WELL_COLOR, stroke: STROKE_COLOR },
        { label: 'Springs', color: SPRING_COLOR, stroke: STROKE_COLOR },
        { label: 'Other', color: OTHER_COLOR, stroke: STROKE_COLOR },
    ],
} satisfies Binding & {
    render: string;
    field: string;
    legend: { label: string; color: string; stroke?: string }[];
};

const circleColor = matchByField('locationtype', {
    Well: WELL_COLOR,
    Spring: SPRING_COLOR,
}, OTHER_COLOR);

const layers: StyleLayer[] = [
    {
        id: 'gw_monitoring_locations-circle',
        type: 'circle',
        paint: {
            'circle-color': circleColor,
            'circle-radius': [
                'interpolate',
                ['linear'],
                ['zoom'],
                6, 3,
                10, 5,
                14, 8,
            ],
            'circle-stroke-color': STROKE_COLOR,
            'circle-stroke-width': 1,
        },
    },
];

export default layers;
