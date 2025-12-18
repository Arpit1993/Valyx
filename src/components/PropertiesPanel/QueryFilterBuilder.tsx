import React from 'react';
import { Box, Typography } from '@mui/material';
import type { NodeParamDefinition } from '../../types/interfaces/apiInterfaces';

import ParamField from './ParamField';

interface QueryFilterBuilderProps {
    name: string;
    definition: NodeParamDefinition;
}

const QueryFilterBuilder: React.FC<QueryFilterBuilderProps> = ({ name, definition }) => {
    console.log('QueryFilterBuilder definition:', definition);
    return (
        <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 2, bgcolor: 'background.default' }}>
            <Typography variant="subtitle2" gutterBottom color="primary">Query Filter</Typography>

            {/* Field Name Selection */}
            {definition.fieldName && (
                <ParamField
                    name="fieldName"
                    definition={definition.fieldName}
                    parentName={name}
                />
            )}

            {/* Operator Selection */}
            {definition.operator && (
                <ParamField
                    name="operator"
                    definition={definition.operator}
                    parentName={name}
                />
            )}

            {/* Value Input - This might be a union type often */}
            {definition.value && (
                <Box sx={{ mt: 1 }}>
                    <Typography variant="caption" color="text.secondary">Value</Typography>
                    <ParamField
                        name="value"
                        definition={definition.value}
                        parentName={name}
                    />
                </Box>
            )}
        </Box>
    );
};

export default QueryFilterBuilder;
