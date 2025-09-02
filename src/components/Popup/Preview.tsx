import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { usePhoto } from '../../contexts/PhotoContext';

const Preview: React.FC = () => {
  const { userPhoto } = usePhoto();

  if (!userPhoto) {
    return (
      <Paper 
        sx={{ 
          p: 2, 
          textAlign: 'center',
          backgroundColor: '#f5f5f5',
          minHeight: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Typography color="textSecondary">
          No photo uploaded yet
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 1, mb: 2 }}>
      <Box
        component="img"
        src={userPhoto}
        alt="Your photo"
        sx={{
          width: '100%',
          height: 'auto',
          maxHeight: 300,
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </Paper>
  );
};

export default Preview;


