export const scope = 'app.screen.InvoiceDetails';

const messages = {
  createdAt: {
    scope: `${scope}.createdAt`,
    options: {
      defaultValue: 'Created at',
    },
  },
  duration: {
    scope: `${scope}.duration`,
    options: {
      defaultValue: 'Duration',
    },
  },
  total: {
    scope: `${scope}.total`,
    options: {
      defaultValue: 'Total',
    },
  },
  paidBy: {
    scope: `${scope}.paidBy`,
    options: {
      defaultValue: 'Paid by',
    },
  },
};

export default messages;
