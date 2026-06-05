import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface OverlayContextType {
  isContactOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
}

const OverlayContext = createContext<OverlayContextType | undefined>(undefined);

export const OverlayProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => {
    setIsContactOpen(true);
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
  };

  const closeContact = () => {
    setIsContactOpen(false);
    // Restore background scrolling
    document.body.style.overflow = 'unset';
  };

  return (
    <OverlayContext.Provider value={{ isContactOpen, openContact, closeContact }}>
      {children}
    </OverlayContext.Provider>
  );
};

export const useOverlay = () => {
  const context = useContext(OverlayContext);
  if (context === undefined) {
    throw new Error('useOverlay must be used within an OverlayProvider');
  }
  return context;
};
