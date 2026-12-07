export const importList = [
    'home',
    'firstSteps',
    'fileUpload',
    'fileProcess',
    'results',
]

export const stateNames = [
    {
        name: 'home',
        status: 'intro',
    },
    {
        name: 'firstSteps',
        status: 'processing',
    },
    {
        name: 'fileUpload',
        status: 'processing',
    },
    {
        name: 'fileProcess',
        status: 'processing',
    },
    {
        name: 'results',
        status: 'results',
    },//all states after this are manually opened using window.nextState({ stateNames object })
];

export const defaultState = {
    name: 'home',
    status: 'intro',
};