import axiosInstance from './axios';
import { API_ENDPOINTS } from '../constants/apiConstants';

export const fetchAvailableNodes = async (filter?: string) => {
    const params = filter ? { node_type: filter } : {};
    const response = await axiosInstance.get(API_ENDPOINTS.NODES.GET_ALL, { params });
    return response.data;
};

export const fetchNodeDetails = async (nodeName: string) => {
    const response = await axiosInstance.get(API_ENDPOINTS.NODES.GET_DETAILS(nodeName));
    return response.data;
};

export const fetchWorkflow = async (workflowId: string) => {
    const response = await axiosInstance.get(API_ENDPOINTS.WORKFLOW.GET(workflowId));
    return response.data;
};

export const updateWorkflow = async (workflowId: string, payload: any) => {
    const response = await axiosInstance.put(API_ENDPOINTS.WORKFLOW.UPDATE(workflowId), payload);
    return response.data;
};
