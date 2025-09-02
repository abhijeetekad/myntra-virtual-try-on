import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import PhotoUpload from '../components/Popup/PhotoUpload';
import Preview from '../components/Popup/Preview';

const App: React.FC = () => {
  return (
    <Container maxWidth="sm" sx={{ p: 2, width: 350 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" component="h1" gutterBottom>
          Myntra Virtual Try-On
        </Typography>
      </Box>
      <Preview />
      <PhotoUpload />
    </Container>
  );
};

export default App;

