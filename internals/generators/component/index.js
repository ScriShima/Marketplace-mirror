const componentExists = require('../utils/componentExists');

module.exports = {
  description: 'Add a route',
  prompts: [
    {
      type: 'input',
      name: 'componentName',
      message: 'What should it be called?',
      default: 'dumb',
      validate: (value) => {
        if (/.+/.test(value)) {
          return componentExists(value)
            ? 'A component with this name already exists'
            : true;
        }

        return 'The name is required';
      },
    },
  ],
  actions: (data) => {
    // Generate ms folders and files
    const actions = [
      {
        type: 'add',
        path: '../../src/components/{{pascalCase componentName}}/index.tsx',
        templateFile: './component/index.tsx.hbs',
        abortOnFail: true,
      },
    ];
    return actions;
  },
};
