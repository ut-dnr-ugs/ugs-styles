/**
 * Oil and gas wells (DOGM) palette. Color is the commodity, shape is the function and trajectory,
 * as on the Utah Division of Oil, Gas and Mining well map.
 *
 * `welltype` holds about 20 values. Each maps to one class here. A combined type such as
 * 'Oil Well/Water Injection Well' takes the class of its current function (injection).
 */
export type OgmWellClass = 'gas' | 'oil' | 'injection' | 'disposal' | 'source' | 'co2' | 'dry' | 'other';

export const OGM_WELL_CLASSES: readonly OgmWellClass[] = ['gas', 'oil', 'injection', 'disposal', 'source', 'co2', 'dry', 'other'];

export const OGM_WELL_CLASS: Record<string, OgmWellClass> = {
    'Gas Well': 'gas',
    'Gas Storage Well': 'gas',
    'Hydrocarbon Storage Well': 'gas',
    'Combined Oil and Gas Well': 'gas',
    'Oil Well': 'oil',
    'Water Injection Well': 'injection',
    'Gas Injection Well': 'injection',
    'Oil Well/Water Injection Well': 'injection',
    'Oil Well/Gas Injection Well': 'injection',
    'Water Disposal Well': 'disposal',
    'Gas Disposal Well': 'disposal',
    'Oil Well/Water Disposal Well': 'disposal',
    'Gas Well/Water Disposal Well': 'disposal',
    'Water Source Well': 'source',
    'Carbon Dioxide Well': 'co2',
    'Dry Hole': 'dry',
};

export const OGM_WELL_COLORS: Record<OgmWellClass, string> = {
    gas: '#E31A1C',
    oil: '#33A02C',
    injection: '#1F78B4',
    disposal: '#6BAED6',
    source: '#08519C',
    co2: '#009688',
    dry: '#B71C1C',
    other: '#9E9E9E',
};

export const OGM_WELL_LABELS: Record<OgmWellClass, string> = {
    gas: 'Gas',
    oil: 'Oil',
    injection: 'Injection',
    disposal: 'Disposal',
    source: 'Water source',
    co2: 'Carbon dioxide',
    dry: 'Dry hole',
    other: 'Other (test, lithium, potash, helium)',
};
