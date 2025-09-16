const componentExists = require('../utils/componentExists');

module.exports = {
  description: 'Add a route',
  prompts: [
    {
      type: 'input',
      name: 'containerName',
      message: 'What should it be called?',
      default: 'dumb',
      validate: (value) => {
        if (/.+/.test(value)) {
          return componentExists(value)
            ? 'A container with this name already exists'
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
        path: '../../src/containers/{{pascalCase containerName}}/slice/index.ts',
        templateFile: './container/slice/index.ts.hbs',
        abortOnFail: true,
      },
      {
        type: 'add',
        path: '../../src/containers/{{pascalCase containerName}}/slice/api.ts',
        templateFile: './container/slice/api.ts.hbs',
        abortOnFail: true,
      },
      {
        type: 'add',
        path: '../../src/containers/{{pascalCase containerName}}/slice/reducers.ts',
        templateFile: './container/slice/reducers.ts.hbs',
        abortOnFail: true,
      },
      {
        type: 'add',
        path: '../../src/containers/{{pascalCase containerName}}/slice/saga.ts',
        templateFile: './container/slice/saga.ts.hbs',
        abortOnFail: true,
      },
      {
        type: 'add',
        path: '../../src/containers/{{pascalCase containerName}}/slice/types.ts',
        templateFile: './container/slice/types.ts.hbs',
        abortOnFail: true,
      },
      {
        type: 'add',
        path: '../../src/containers/{{pascalCase containerName}}/index.tsx',
        templateFile: './container/index.tsx.hbs',
        abortOnFail: true,
      },
    ];

    actions.push({
      type: 'modify',
      path: '../../src/types/RootState.ts',
      pattern: '/** UNSAFE_REMOVE_IMPORT */',
      template: `/** UNSAFE_REMOVE_IMPORT */
import { {{pascalCase containerName}}State } from 'containers/{{pascalCase containerName}}/slice/types';`,
    });
    actions.push({
      type: 'modify',
      path: '../../src/types/RootState.ts',
      pattern: 'export interface RootState {',
      template: `export interface RootState {
  {{pascalCase containerName}}:{{pascalCase containerName}}State;`,
    });

    actions.push({
      type: 'prettify',
      // path: `/${data.containerName}/src/routes`,
      path: './src/containers',
    });
    return actions;
  },
};
