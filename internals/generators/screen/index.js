const componentExists = require('../utils/componentExists');

module.exports = {
  description: 'Add a route',
  prompts: [
    {
      type: 'input',
      name: 'screenName',
      message: 'What should it be called?',
      default: 'dumb',
      validate: (value) => {
        if (/.+/.test(value)) {
          return componentExists(value)
            ? 'A screen with this name already exists'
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
        path: '../../src/screens/{{pascalCase screenName}}/index.tsx',
        templateFile: './screen/index.tsx.hbs',
        abortOnFail: true,
      },
      {
        type: 'modify',
        path: '../../src//navigators/constants.ts',
        pattern: 'export const SCREENS = {',
        template: `export const SCREENS = {
        {{constantCase screenName}}: 'SCREEN_{{constantCase screenName}}', `,
      },
      {
        type: 'modify',
        path: '../../src/navigators/DefaultStackNavigator/index.tsx',
        pattern: '</Stack.Navigator>',
        template: `<Stack.Screen
        options={ { headerShown: false } }
        key={SCREENS.{{constantCase screenName}} }
        name={SCREENS.{{constantCase screenName}} }
        component={ {{pascalCase screenName}} }
      />
      </Stack.Navigator>`,
      },
      {
        type: 'modify',
        path: '../../src/navigators/DefaultStackNavigator/index.tsx',
        pattern: `import React from 'react';`,
        template: `import React from 'react';
        import {{pascalCase screenName}} from 'screens/{{pascalCase screenName}}';
        `,
      },
    ];
    actions.push({
      type: 'prettify_absolute',
      // path: `/${data.containerName}/src/routes`,
      path: './src/screens',
    });
    actions.push({
      type: 'prettify_absolute',
      // path: `/${data.containerName}/src/routes`,
      path: './src/navigators',
    });

    return actions;
  },
};
