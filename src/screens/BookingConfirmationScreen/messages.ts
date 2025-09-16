export const scope = 'app.screen.BookingConfirmationScreen';

const messages = {
  orderIsPaid: {
    scope: `${scope}.orderIsPaid`,
    options: {
      defaultValue: 'You order is already paid!',
    },
  },
  confirmOrder: {
    scope: `${scope}.confirmOrder`,
    options: {
      defaultValue: 'Book appointment and view confirmation',
    },
  },
};

export default messages;
