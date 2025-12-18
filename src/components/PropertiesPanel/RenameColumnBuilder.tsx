import React from 'react';
import { Box, Typography } from '@mui/material';
import type { NodeParamDefinition } from '../../types/interfaces/apiInterfaces';

import ParamField from './ParamField';

interface RenameColumnBuilderProps {
    name: string;
    definition: NodeParamDefinition;
}

const RenameColumnBuilder: React.FC<RenameColumnBuilderProps> = ({ name, definition }) => {
    return (
        <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 2, bgcolor: 'background.default' }}>
            <Typography variant="subtitle2" gutterBottom color="primary">Rename Column Operation</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {definition.oldValue && (
                    <ParamField name={`${name}.oldValue`} definition={definition.oldValue} parentName={name} />
                )}
                {definition.newValue && (
                    <ParamField name={`${name}.newValue`} definition={definition.newValue} parentName={name} />
                )}
            </Box>
        </Box>
    );
};

export default RenameColumnBuilder;
