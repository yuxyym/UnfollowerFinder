export const importList = [
    'home',
    'firstSteps',
    'fileUpload',
    'fileProcess',
    'results',
    'privacy',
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
    {
        name: 'privacy',
        status: 'intro',
    },
];

export const defaultState = {
    name: 'home',
    status: 'intro',
};