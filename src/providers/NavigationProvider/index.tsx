import React from 'react';
import BookingSummaryModal from 'screens/CheckoutScreen/components/BookingSummaryModal';

export type INavigationProviderProps = {
  children: any;
};

const NavigationProvider: React.FC<INavigationProviderProps> = ({
  children,
}) => {
  return (
    <>
      <BookingSummaryModal />
      {children}
    </>
  );
};

export { NavigationProvider };
