import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const EnrollmentModalContext = createContext(null);

export const EnrollmentModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState({ interest: '' });

  const openModal = useCallback((interest = '') => {
    setPrefill({ interest });
    setIsOpen(true);
    // Prevent background scroll
    document.body.style.overflow = 'hidden';
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = '';
  }, []);

  const value = useMemo(() => ({ isOpen, openModal, closeModal, prefill }), [isOpen, openModal, closeModal, prefill]);

  return (
    <EnrollmentModalContext.Provider value={value}>{children}</EnrollmentModalContext.Provider>
  );
};

export const useEnrollmentModal = () => {
  const ctx = useContext(EnrollmentModalContext);
  if (!ctx) throw new Error('useEnrollmentModal must be used within EnrollmentModalProvider');
  return ctx;
};
