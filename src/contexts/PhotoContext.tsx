import React, { createContext, useContext, useState, useEffect } from 'react';

interface PhotoContextType {
  userPhoto: string | null;
  setUserPhoto: (photo: string | null) => void;
  clearPhoto: () => void;
}

const PhotoContext = createContext<PhotoContextType | undefined>(undefined);

export const usePhoto = () => {
  const context = useContext(PhotoContext);
  if (context === undefined) {
    throw new Error('usePhoto must be used within a PhotoProvider');
  }
  return context;
};

export const PhotoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userPhoto, setUserPhoto] = useState<string | null>(null);

  // Load photo from storage on mount
  useEffect(() => {
    chrome.storage.local.get(['userPhoto'], (result) => {
      if (result.userPhoto) {
        setUserPhoto(result.userPhoto);
      }
    });
  }, []);

  // Save photo to storage whenever it changes
  useEffect(() => {
    if (userPhoto) {
      chrome.storage.local.set({ userPhoto });
    }
  }, [userPhoto]);

  const clearPhoto = () => {
    setUserPhoto(null);
    chrome.storage.local.remove(['userPhoto']);
  };

  return (
    <PhotoContext.Provider value={{ userPhoto, setUserPhoto, clearPhoto }}>
      {children}
    </PhotoContext.Provider>
  );
};

