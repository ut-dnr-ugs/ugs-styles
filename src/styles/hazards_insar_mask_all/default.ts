import type { StyleSpec } from '../../types';

/**
 * InSAR temporal coherence pixel-quality mask (statewide raster COG).
 * Matches GeoServer SLD `hazrds_insar_pixelquality_mask`:
 *   0 = Outside basin (transparent)
 *   1 = Coherence < 0.8 (transparent)
 *   2 = Coherence >= 0.8 (#1A9641 opaque green)
 */
export const spec = {
    itemId: 'hazards_insar_mask_all',
    render: 'default',
    kind: 'raster',
    assets: ['visual', 'cog'],
    archetype: 'discrete-raster',
    title: 'InSAR Coherence Mask',
    nodata: 0,
    colormap: {
        '0': [0, 0, 0, 0],
        '1': [0, 0, 0, 0],
        '2': [26, 150, 65, 255],
    },
    legend: [
        { label: 'Coherence ≥ 0.8', color: '#1A9641', value: '2', shape: 'fill' as const },
    ],
} satisfies StyleSpec;
