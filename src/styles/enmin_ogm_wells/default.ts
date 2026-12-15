// Seeded from live GeoServer: ../sldStyleFiles/energy_minerals/energy_minerals_wells_style.sld (WMS GetStyles → geostyler, one-time capture).
// GeoServer is retiring — this committed module is now the source of truth; edit freely.
import type { Binding, StyleLayer } from '../../types';

export const spec = {
    itemId: 'enmin_ogm_wells',
    render: 'default',
    kind: 'vector',
    assets: ['pmtiles'],
    title: "wellswithtops_hascore",
    field: 'welltype',
    legend: [
        { label: 'Carbon Dioxide Well', value: 'Carbon Dioxide Well', color: '#009688', stroke: '#232323' },
        { label: 'Dry Hole', value: 'Dry Hole', color: '#b71c1c', stroke: '#232323' },
        { label: 'Gas Injection Well', value: 'Gas Injection Well', color: '#f46d43', stroke: '#232323' },
        { label: 'Gas Storage Well', value: 'Gas Storage Well', color: '#bd0026', stroke: '#232323' },
        { label: 'Gas Well', value: 'Gas Well', color: '#e31a1c', stroke: '#232323' },
        { label: 'Helium Well', value: 'Helium Well', color: '#e6ab02', stroke: '#232323' },
        { label: 'Oil Well', value: 'Oil Well', color: '#33a02c', stroke: '#232323' },
        { label: 'Test Well', value: 'Test Well', color: '#8e5ccb', stroke: '#232323' },
        { label: 'Unknown', value: 'Unknown', color: '#9e9e9e', stroke: '#232323' },
        { label: 'Water Disposal Well', value: 'Water Disposal Well', color: '#6baed6', stroke: '#232323' },
        { label: 'Water Injection Well', value: 'Water Injection Well', color: '#1f78b4', stroke: '#232323' },
        { label: 'Water Source Well', value: 'Water Source Well', color: '#08519c', stroke: '#232323' },
    ],
} satisfies Binding & { render: string; field: string };

// Faithful translation of the SLD rules (filters + paint preserved). Tune as needed.
const layers: StyleLayer[] = [
    {
        "id": "enmin_ogm_wells-0",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#009688",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "carbon dioxide well"
        ]
    },
    {
        "id": "enmin_ogm_wells-1",
        "type": "circle",
        "paint": {
            "circle-radius": 2,
            "circle-color": "#b71c1c",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "dry hole"
        ]
    },
    {
        "id": "enmin_ogm_wells-2",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#f46d43",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "gas injection well"
        ]
    },
    {
        "id": "enmin_ogm_wells-3",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#bd0026",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "gas storage well"
        ]
    },
    {
        "id": "enmin_ogm_wells-4",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#e31a1c",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "gas well"
        ]
    },
    {
        "id": "enmin_ogm_wells-5",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#e6ab02",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "helium well"
        ]
    },
    {
        "id": "enmin_ogm_wells-6",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#33a02c",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "oil well"
        ]
    },
    {
        "id": "enmin_ogm_wells-7",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#8e5ccb",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "test well"
        ]
    },
    {
        "id": "enmin_ogm_wells-8",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#9e9e9e",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "unknown"
        ]
    },
    {
        "id": "enmin_ogm_wells-9",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#6baed6",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "water disposal well"
        ]
    },
    {
        "id": "enmin_ogm_wells-10",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#1f78b4",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "water injection well"
        ]
    },
    {
        "id": "enmin_ogm_wells-11",
        "type": "circle",
        "paint": {
            "circle-radius": 2.5,
            "circle-color": "#08519c",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "#232323"
        },
        "filter": [
            "==",
            [
                "downcase",
                [
                    "to-string",
                    [
                        "get",
                        "welltype"
                    ]
                ]
            ],
            "water source well"
        ]
    }
];
export default layers;
