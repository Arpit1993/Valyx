export interface NodeCategory {
    count: number;
    items: string[];
}

export interface AvailableNodesResponse {
    activities?: NodeCategory;
    controllers?: NodeCategory;
    triggers?: NodeCategory;
    total_count?: number;
    // If filtered
    type?: string;
    count?: number;
    items?: string[];
}

export interface NodeParamDefinition {
    type: 'text' | 'url' | 'dropdown' | 'list' | 'base' | 'query_filter' | 'rename_column' | 'dataclass' | 'condition' | 'edge_input' | 'edge_output';
    hint?: string;
    isRequired?: boolean;
    allowedValues?: string[];
    options?: NodeParamDefinition[]; // For unions or lists
    // Complex types fields
    fieldName?: NodeParamDefinition;
    operator?: NodeParamDefinition;
    value?: NodeParamDefinition;
    oldValue?: NodeParamDefinition;
    newValue?: NodeParamDefinition;
    dataclassDict?: NodeParamDefinition;
}

export interface NodeDetails {
    name: string;
    type: 'activity' | 'trigger' | 'controller';
    params: Record<string, NodeParamDefinition>;
}

export interface WorkflowNode {
    nodeId: string;
    nodeType: 'activity' | 'trigger' | 'controller';
    nodeName: string;
    params?: Record<string, any>;
    nodeParams?: Record<string, any>;
    nodeInputs?: Record<string, any>;
    position?: { x: number; y: number };
}

export interface WorkflowEdge {
    fromNodeId: string;
    toNodeId: string;
    edgeName?: string;
}

export interface WorkflowDefinition {
    nodes: Record<string, WorkflowNode>;
    edges: WorkflowEdge[];
}

export interface WorkflowResponse {
    workflowId: string;
    definition: WorkflowDefinition;
}
