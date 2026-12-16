import React from 'react';
import { FAQSection } from './FAQSection';
import { ContactSupportSection } from './ContactSupportSection';

export const SupportPage = (): React.JSX.Element => {
  return (
    <>
      <FAQSection />
      <ContactSupportSection />
    </>
  );
};
