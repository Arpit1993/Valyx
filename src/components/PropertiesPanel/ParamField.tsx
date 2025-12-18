import React, { useState } from 'react';
import { useFormContext, Controller, useFieldArray } from 'react-hook-form';
import { TextField, MenuItem, Box, Typography, Button, IconButton, ToggleButton, ToggleButtonGroup } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import type { NodeParamDefinition } from '../../types/interfaces/apiInterfaces';
import RenameColumnBuilder from './RenameColumnBuilder';
import QueryFilterBuilder from './QueryFilterBuilder';

import { formatLabel } from '../../utils/stringUtils';
import { CustomInput } from '../../core-components/Input/CustomInput';

interface ParamFieldProps {
    name: string;
    definition: NodeParamDefinition;
    parentName?: string; // For nesting
}

const ParamField: React.FC<ParamFieldProps> = ({ name, definition, parentName }) => {
    const { control } = useFormContext();
    const fieldName = parentName ? `${parentName}.${name}` : name;
    const isRequired = definition.isRequired;
    const label = formatLabel(name);

    // --- Handlers for Text / URL / Base ---
    if (definition.type === 'text' || definition.type === 'url' || definition.type === 'base') {
        if (definition.options && definition.options.length > 0) {
            return <UnionField name={name} definition={definition} parentName={parentName} />;
        }

        return (
            <Controller
                name={fieldName}
                control={control}
                defaultValue=""
                rules={{ required: isRequired }}
                render={({ field, fieldState: { error } }) => (
                    <CustomInput
                        {...field}
                        label={label}
                        fullWidth
                        margin="normal"
                        size="small"
                        required={isRequired}
                        placeholder={definition.hint}
                        error={!!error}
                        helperText={error ? 'This field is required' : definition.hint}
                    />
                )}
            />
        );
    }

    // --- Handler for Dropdown ---
    if (definition.type === 'dropdown') {
        return (
            <Controller
                name={fieldName}
                control={control}
                defaultValue=""
                rules={{ required: isRequired }}
                render={({ field, fieldState: { error } }) => (
                    <TextField
                        {...field}
                        select
                        label={label}
                        fullWidth
                        margin="normal"
                        size="small"
                        required={isRequired}
                        error={!!error}
                        helperText={error ? 'Selection is required' : definition.hint}
                    >
                        {definition.allowedValues?.map((val: string) => (
                            <MenuItem key={val} value={val}>{val}</MenuItem>
                        ))}
                    </TextField>
                )}
            />
        );
    }

    // --- Handler for List ---
    if (definition.type === 'list') {
        return <ListField name={fieldName} label={label} itemDefinition={definition.options?.[0]} />;
    }

    // --- Handler for Query Filter ---
    if (definition.type === 'query_filter') {
        return (
            <Box sx={{ mt: 2 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>{label}</Typography>
                <QueryFilterBuilder name={fieldName} definition={definition} />
            </Box>
        );
    }

    // --- Handler for Rename Column ---
    if (definition.type === 'rename_column') {
        return (
            <Box sx={{ mt: 2 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>{label}</Typography>
                <RenameColumnBuilder name={fieldName} definition={definition} />
            </Box>
        );
    }

    // --- Handler for Dataclass / Condition (JSON input for now) ---
    if (definition.type === 'dataclass' || definition.type === 'condition') {
        if (definition.dataclassDict) {
            return <ParamField name="dataclassDict" definition={definition.dataclassDict} parentName={fieldName} />;
        }
        // Fallback
        return (
            <Controller
                name={fieldName}
                control={control}
                defaultValue=""
                render={({ field }) => (
                    <TextField
                        {...field}
                        label={label}
                        fullWidth
                        margin="normal"
                        size="small"
                        multiline
                        rows={4}
                        placeholder='{ "key": "value" }'
                        helperText={`Enter JSON for ${definition.type}`}
                        sx={{ fontFamily: 'monospace' }}
                    />
                )}
            />
        );
    }

    // Fallback
    return (
        <Box sx={{ border: '1px dashed red', p: 1, my: 1 }}>
            <Typography variant="caption" color="error">Unknown Type: {definition.type}</Typography>
        </Box>
    );
};

// --- Sub-component: Union Field ---
const UnionField: React.FC<ParamFieldProps> = ({ name, definition, parentName }) => {
    const [selectedTypeIndex, setSelectedTypeIndex] = useState<number>(0);
    const options = definition.options || [];

    const currentOption = options[selectedTypeIndex] || { type: 'text' };

    return (
        <Box sx={{ mt: 2, p: 1.5, border: '1px dashed', borderColor: 'divider', borderRadius: 1 }}>
            <Typography variant="caption" display="block" gutterBottom>
                {name} (Select Type)
            </Typography>
            <ToggleButtonGroup
                value={selectedTypeIndex}
                exclusive
                onChange={(_, newIndex) => { if (newIndex !== null) setSelectedTypeIndex(newIndex); }}
                size="small"
                sx={{ mb: 2 }}
            >
                {options.map((opt: NodeParamDefinition, idx: number) => (
                    <ToggleButton key={idx} value={idx}>
                        {opt.type}
                    </ToggleButton>
                ))}
            </ToggleButtonGroup>

            <ParamField
                name={name}
                definition={currentOption}
                parentName={parentName}
            />
        </Box>
    );
};


// --- Sub-component: List Field ---
const ListField: React.FC<{ name: string; label: string; itemDefinition?: NodeParamDefinition }> = ({ name, label, itemDefinition }) => {
    const { control } = useFormContext();
    const { fields, append, remove } = useFieldArray({
        control,
        name: name,
    });

    return (
        <Box sx={{ mt: 2, mb: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1, p: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="caption" color="text.secondary">{label}</Typography>
                <Button
                    startIcon={<AddIcon />}
                    size="small"
                    onClick={() => append('')}
                    variant="text"
                    sx={{ fontSize: '0.7rem' }}
                >
                    Add
                </Button>
            </Box>

            {fields.map((field, index) => (
                <Box key={field.id} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
                    <Box sx={{ flexGrow: 1 }}>
                        <ParamField
                            name={`[${index}]`}
                            definition={itemDefinition || { type: 'text' }}
                            parentName={name}
                        />
                    </Box>
                    <IconButton size="small" onClick={() => remove(index)} sx={{ mt: 2 }} color="error">
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                </Box>
            ))}
            {fields.length === 0 && (
                <Typography variant="caption" color="text.disabled" sx={{ fontStyle: 'italic', display: 'block', textAlign: 'center', py: 1 }}>
                    No items
                </Typography>
            )}
        </Box>
    );
};

export default ParamField;
