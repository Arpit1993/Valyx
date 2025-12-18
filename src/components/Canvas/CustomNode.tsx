import { memo } from 'react';

import { Handle, Position, type NodeProps } from 'reactflow';

import { Paper, Typography, Box, useTheme } from '@mui/material';
import BoltIcon from '@mui/icons-material/Bolt';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import AltRouteIcon from '@mui/icons-material/AltRoute';

const CustomNode = ({ data, type, selected }: NodeProps) => {
    const theme = useTheme();

    // Design Logic
    let color = theme.palette.primary.main;
    let Icon = SettingsSuggestIcon;

    if (type === 'trigger') {
        color = theme.palette.warning.main;
        Icon = BoltIcon;
    } else if (type === 'controller') {
        color = theme.palette.info.main;
        Icon = AltRouteIcon;
    }

    return (
        <Paper
            elevation={selected ? 8 : 2}
            sx={{
                padding: '10px 15px',
                borderRadius: '12px',
                minWidth: 150,
                borderLeft: `6px solid ${color}`,
                background: theme.palette.background.paper,
                transition: 'all 0.2s ease',
                '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: theme.shadows[4]
                },
                ...(selected && {
                    ring: `2px solid ${theme.palette.primary.main}`,
                    borderColor: theme.palette.primary.main // Override border left? No, keep the type indicator
                })
            }}
        >
            <Handle
                type="target"
                position={Position.Left}
                style={{ background: theme.palette.text.secondary, width: 8, height: 8 }}
            />

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Icon sx={{ color }} fontSize="small" />
                <Box>
                    <Typography variant="subtitle2" sx={{ lineHeight: 1.2, fontWeight: 600 }}>
                        {data.label}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
                        {type}
                    </Typography>
                </Box>
            </Box>

            <Handle
                type="source"
                position={Position.Right}
                style={{ background: theme.palette.text.secondary, width: 8, height: 8 }}
            />
        </Paper>
    );
};

export default memo(CustomNode);
