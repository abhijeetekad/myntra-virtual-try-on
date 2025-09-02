import React, { useRef } from 'react';
import { Button, Box, Typography } from '@mui/material';
import { usePhoto } from '../../contexts/PhotoContext';
import { CloudUpload, Delete } from '@mui/icons-material';

const PhotoUpload: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setUserPhoto, clearPhoto, userPhoto } = usePhoto();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setUserPhoto(base64String);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error processing image:', error);
      alert('Error processing image. Please try again.');
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      
      {!userPhoto ? (
        <Button
          variant="contained"
          startIcon={<CloudUpload />}
          fullWidth
          onClick={() => fileInputRef.current?.click()}
        >
          Upload Your Photo
        </Button>
      ) : (
        <Button
          variant="outlined"
          color="error"
          startIcon={<Delete />}
          fullWidth
          onClick={clearPhoto}
        >
          Reset Photo
        </Button>
      )}
      
      <Typography variant="caption" display="block" sx={{ mt: 1, textAlign: 'center', color: 'text.secondary' }}>
        Photo is stored locally in your browser
      </Typography>
    </Box>
  );
};

export default PhotoUpload;


