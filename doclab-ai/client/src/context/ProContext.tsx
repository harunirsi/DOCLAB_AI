'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface ProContextType {
  credits: number;
  isPro: boolean;
  isOpen: boolean;
  openProModal: () => void;
  closeProModal: () => void;
  useCredit: () => boolean;
  upgradeToPro: () => void;
}

const ProContext = createContext<ProContextType | undefined>(undefined);

export const ProProvider = ({ children }: { children: ReactNode }) => {
  const [credits, setCredits] = useState(3);
  const [isPro, setIsPro] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('doclab_credits');
    const savedPro = localStorage.getItem('doclab_isPro');
    if (saved) setCredits(Number(saved));
    if (savedPro) setIsPro(savedPro === 'true');
  }, []);

  const openProModal = () => setIsOpen(true);
  const closeProModal = () => setIsOpen(false);

  const useCredit = () => {
    if (isPro) return true;
    if (credits > 0) {
      const newC = credits - 1;
      setCredits(newC);
      localStorage.setItem('doclab_credits', String(newC));
      return true;
    }
    openProModal();
    return false;
  }

  const upgradeToPro = () => {
    setIsPro(true);
    localStorage.setItem('doclab_isPro', 'true');
    closeProModal();
  }

  return (
    <ProContext.Provider value={{ credits, isPro, isOpen, openProModal, closeProModal, useCredit, upgradeToPro }}>
      {children}
    </ProContext.Provider>
  );
};

export const usePro = () => {
  const context = useContext(ProContext);
  if (!context) throw new Error('usePro must be used within ProProvider');
  return context;
};
