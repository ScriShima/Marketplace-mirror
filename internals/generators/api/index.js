const componentExists = require('../utils/componentExists');
const { getContainersList } = require('../utils/getContainersList');

module.exports = {
  description: 'Add a route',
  prompts: [
    {
      type: 'list',
      name: 'containerName',
      message: 'What container should have the api call?',
      choices: () => getContainersList(),
    },
    {
      type: 'input',
      name: 'apiActionName',
      message: 'What is the Api Action Name?',
      default: '',
    },
  ],
  actions: (data) => {
    const actions = [
      // Add the API constant
      {
        type: 'modify',
        path: '../../src/containers/{{containerName}}/slice/api.ts',
        pattern: '/** UNSAFE_DELETE_API_ENDPOINTS_TEMPLATE */',
        template: `/** UNSAFE_DELETE_API_ENDPOINTS_TEMPLATE */
export const {{constantCase apiActionName}}_API = '{{apiActionName}}';`,
      },
      // Add the saga generic function
      {
        type: 'modify',
        path: '../../src/containers/{{containerName}}/slice/saga.ts',
        pattern: 'export default function* Saga() {',
        template: `export default function* Saga() {
  yield takeLatest(actions.{{apiActionName}}, {{apiActionName}}Function);`,
      },
      {
        type: 'modify',
        path: '../../src/containers/{{containerName}}/slice/saga.ts',
        pattern: `} from './api';`,
        template: `, {{constantCase apiActionName}}_API } from './api';`,
      },
      {
        type: 'modify',
        path: '../../src/containers/{{containerName}}/slice/saga.ts',
        pattern: 'export default function* Saga() {',
        templateFile: './api/sagaFunctionTemplate.hbs',
      },
      // Add Reducers for the action
      {
        type: 'modify',
        path: '../../src/containers/{{containerName}}/slice/reducers.ts',
        pattern: 'export default {',
        templateFile: './api/reducersTemplate.hbs',
      },
    ];

    actions.push({
      type: 'prettify',
      // path: `/${data.containerName}/src/routes`,
      path: './src/containers',
    });
    return actions;
  },
};
