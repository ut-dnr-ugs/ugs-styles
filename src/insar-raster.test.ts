import test from 'node:test';
import assert from 'node:assert/strict';
import { featureFilter, type FilterSpecification } from '@maplibre/maplibre-gl-style-spec';
import { generate } from './archetypes';
import { spec as maskSpec } from './styles/hazards_insar_mask_all/default';
import cumulativeLayers, { spec as cumulativeSpec } from './styles/hazards_displacement_insar/cumulative';
import yearlyLayers, { spec as yearlySpec } from './styles/hazards_displacement_insar/yearly';
import velocityLayers, { spec as velocitySpec } from './styles/hazards_displacement_insar/velocity';

void test('discrete-raster archetype accepts valid RGBA colormaps and returns empty GL layers', () => {
    assert.deepEqual(generate(maskSpec), []);
    assert.deepEqual(maskSpec.colormap['2'], [26, 150, 65, 255]);
    assert.equal(maskSpec.legend[0]?.color, '#1A9641');
});

void test('discrete-raster archetype rejects invalid keys and malformed RGBA tuples', () => {
    assert.throws(() => generate({
        itemId: 'bad_mask',
        render: 'default',
        kind: 'raster',
        assets: ['cog'],
        archetype: 'discrete-raster',
    }), /non-empty 'colormap'/);

    for (const badKey of ['', ' ', '1.5', '0x10', 'NaN']) {
        assert.throws(() => generate({
            itemId: 'bad_mask',
            render: 'default',
            kind: 'raster',
            assets: ['cog'],
            archetype: 'discrete-raster',
            colormap: { [badKey]: [26, 150, 65, 255] },
        }), /base-10 integer/);
    }

    assert.throws(() => generate({
        itemId: 'bad_mask',
        render: 'default',
        kind: 'raster',
        assets: ['cog'],
        archetype: 'discrete-raster',
        colormap: { '2': [26, 300, 65, 255] },
    }), /0\.\.255/);

    const shortTuple: Record<string, [number, number, number, number]> = {};
    Reflect.set(shortTuple, '2', [26, 150, 65]);
    assert.throws(() => generate({
        itemId: 'bad_mask',
        render: 'default',
        kind: 'raster',
        assets: ['cog'],
        archetype: 'discrete-raster',
        colormap: shortTuple,
    }), /0\.\.255/);
});

void test('hazards_displacement_insar renders evaluate cleanly under MapLibre featureFilter (including null/missing values)', () => {
    const evalFilter = (filter: FilterSpecification | undefined, properties: Record<string, unknown>): boolean =>
        featureFilter(filter).filter({ zoom: 10 }, { type: 3, properties });

    for (const [spec, layers, expectedBins] of [
        [cumulativeSpec, cumulativeLayers, 13],
        [yearlySpec, yearlyLayers, 22],
        [velocitySpec, velocityLayers, 13],
    ] as const) {
        assert.equal(spec.itemId, 'hazards_displacement_insar');
        assert.equal(spec.field, 'value_inches_min');
        const hasMeta = (m: unknown, key: string, expected?: unknown): boolean => {
            if (typeof m !== 'object' || m === null || !(key in m)) return false;
            return expected === undefined || Reflect.get(m, key) === expected;
        };
        const fills = layers.filter((l) => l.type === 'fill');
        const binFills = fills.filter((l) => hasMeta(l.metadata, 'ugs:rule'));
        assert.equal(binFills.length, expectedBins);
        assert.ok(binFills.some((l) => hasMeta(l.metadata, 'ugs:zero', true)));

        // Null and missing value_inches_min must never throw or match any numeric bin.
        for (const l of binFills) {
            assert.equal(evalFilter(l.filter, { value_inches_min: null }), false);
            assert.equal(evalFilter(l.filter, {}), false);
        }

        // Confirmed-low hatch layer matches low/very low + independent_confirmation === true only.
        const hatch = fills.find((l) => l.id.endsWith('-hatch-confirmed-low'));
        assert.ok(hatch?.filter);
        assert.equal(evalFilter(hatch.filter, { data_qual: 'low', independent_confirmation: true }), true);
        assert.equal(evalFilter(hatch.filter, { data_qual: 'very low', independent_confirmation: true }), true);
        assert.equal(evalFilter(hatch.filter, { data_qual: 'low', independent_confirmation: false }), false);
        assert.equal(evalFilter(hatch.filter, { data_qual: 'high', independent_confirmation: true }), false);
    }

    // Yearly nodata layer matches both explicit null and missing property, and not numeric rows.
    const noData = yearlyLayers.find((l) => l.type === 'fill' && l.id.endsWith('-nodata-fill'));
    assert.ok(noData?.type === 'fill' && noData.filter);
    assert.equal(evalFilter(noData.filter, { value_inches_min: null }), true);
    assert.equal(evalFilter(noData.filter, {}), true);
    assert.equal(evalFilter(noData.filter, { value_inches_min: -2.5 }), false);
});
