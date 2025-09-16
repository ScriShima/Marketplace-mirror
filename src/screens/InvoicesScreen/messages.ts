export const scope = 'app.screen.InvoicesScreen';

const messages = {
  servicesAt: {
    scope: `${scope}.servicesAt`,
    options: {
      defaultValue: 'services at',
    },
  },
  toastView: {
    scope: `${scope}.toastView`,
    options: {
      defaultValue: 'Tap to view report',
    },
  },
  noinvoices: {
    scope: `${scope}.noinvoices`,
    options: {
      defaultValue: 'No invoices',
    },
  },
  bookSomething: {
    scope: `${scope}.bookSomething`,
    options: {
      defaultValue:
        'Book something and pay. Here you will see all your invoices!',
    },
  },
  downloadPdf: {
    scope: `${scope}.downloadPdf`,
    options: {
      defaultValue: 'PDF',
    },
  },
  savedTo: {
    scope: `${scope}.savedTo`,
    options: {
      defaultValue: 'Saved to',
    },
  },
};

export default messages;
