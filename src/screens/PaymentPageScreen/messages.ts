export const scope = 'app.screen.PaymentPageScreen';

const messages = {
  creditDebitCard: {
    scope: `${scope}.creditDebitCard`,
    options: {
      defaultValue: 'By Card',
    },
  },
  myCards: {
    scope: `${scope}.myCards`,
    options: {
      defaultValue: 'My Cards',
    },
  },
  cash: {
    scope: `${scope}.cash`,
    options: {
      defaultValue: 'Cash',
    },
  },
  pay: {
    scope: `${scope}.pay`,
    options: {
      defaultValue: 'Pay',
    },
  },
  cardDetails: {
    scope: `${scope}.cardDetails`,
    options: {
      defaultValue: 'Card Details',
    },
  },
  addCard: {
    scope: `${scope}.addCard`,
    options: {
      defaultValue: 'Add Credit/Debit Card',
    },
  },
  saveCard: {
    scope: `${scope}.saveCard`,
    options: {
      defaultValue: 'Save Card',
    },
  },
  bookNow: {
    scope: `${scope}.bookNow`,
    options: {
      defaultValue: 'Book Now',
    },
  },
  selectPaymentMethod: {
    scope: `${scope}.selectPaymentMethod`,
    options: {
      defaultValue: 'Select Payment Method',
    },
  },
};

export default messages;
