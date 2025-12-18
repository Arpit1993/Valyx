export const API_BASE_URL = 'https://rubik.valyx.com/';

export const API_ENDPOINTS = {
    NODES: {
        GET_ALL: '/nodes',
        GET_DETAILS: (nodeName: string) => `/nodeDetails/${nodeName}`,
    },
    WORKFLOW: {
        GET: (workflowId: string) => `/workflows/${workflowId}`,
        UPDATE: (workflowId: string) => `/workflow/update/${workflowId}`,
    },
};
