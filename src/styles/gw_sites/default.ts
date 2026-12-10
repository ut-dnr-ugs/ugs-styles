/**
 * Groundwater Project Study Areas (Site Areas / Basins).
 *
 * Matches the legacy Groundwater Monitoring Portal symbology (gwportal.geology.utah.gov):
 * Amber semi-transparent fill with darker amber outline.
 */
import type { Binding, StyleLayer } from '../../types';

const FILL_COLOR = 'rgba(255, 176, 0, 0.25)';
const STROKE_COLOR = '#734C00';

export const spec = {
    itemId: 'gw_sites',
    render: 'default',
    kind: 'vector',
    assets: ['pmtiles'],
    title: 'Groundwater Project Study Areas',
    legend: [
        { label: 'Study Area', color: FILL_COLOR, stroke: STROKE_COLOR },
    ],
} satisfies Binding & {
    render: string;
    legend: { label: string; color: string; stroke?: string }[];
};

const layers: StyleLayer[] = [
    {
        id: 'gw_sites-fill',
        type: 'fill',
        paint: {
            'fill-color': FILL_COLOR,
            'fill-outline-color': STROKE_COLOR,
        },
    },
    {
        id: 'gw_sites-line',
        type: 'line',
        paint: {
            'line-color': STROKE_COLOR,
            'line-width': 1.5,
        },
    },
];

export default layers;
