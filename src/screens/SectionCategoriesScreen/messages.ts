export const scope = 'app.screen.InvoiceDetails';

const messages = {
  createdAt: {
    scope: `${scope}.createdAt`,
    options: {
      defaultValue: 'Created at',
    },
  },
  categories: {
    scope: `${scope}.categories`,
    options: {
      defaultValue: 'Categories',
    },
  },
  noCategories: {
    scope: `${scope}.noCategories`,
    options: {
      defaultValue: 'No categories with this section',
    },
  },
  total: {
    scope: `${scope}.total`,
    options: {
      defaultValue: 'Total',
    },
  },
};

export default messages;
