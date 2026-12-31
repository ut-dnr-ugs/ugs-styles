/** Utah Flux Network eddy covariance stations: one color, since the network is a handful of sites. */
import type { StyleSpec } from '../../types';

export const spec = {
    itemId: 'ufn_flux_stations',
    render: 'default',
    kind: 'vector',
    assets: ['pmtiles'],
    archetype: 'point',
    color: '#D1491C',
    title: 'Flux Stations',
    legend: [
        { label: 'Flux Station', color: '#D1491C', stroke: '#444444', shape: 'circle' },
    ],
} satisfies StyleSpec;
