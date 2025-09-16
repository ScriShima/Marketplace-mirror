/**
 * generator/index.js
 *
 * Exports the generators so plop knows them
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const containerGenerator = require('./container/index.js');
const screenGenerator = require('./screen/index.js');
const componentGenerator = require('./component/index.js');
const apiGenerator = require('./api/index.js');

/**
 * Every generated backup file gets this extension
 * @type {string}
 */
const BACKUPFILE_EXTENSION = 'rbgen';

module.exports = (plop) => {
  plop.setGenerator('container', containerGenerator);
  plop.setGenerator('screen', screenGenerator);
  plop.setGenerator('component', componentGenerator);
  plop.setGenerator('api', apiGenerator);
  plop.addHelper('curly', (_, open) => (open ? '{' : '}'));
  plop.setActionType('prettify', (answers, config) => {
    // `${answers.containerName}`;
    const folderPathTSFiles = `${path.join(
      __dirname,
      '/../../',
      config.path,
      answers.containerName ? '' : `${answers.containerName}`,
      '**',
      '**.ts',
    )}`;
    execSync(`yarn prettify "${folderPathTSFiles}"`);
    return true;
  });
  plop.setActionType('prettify_absolute', (answers, config) => {
    const folderPathTSFiles = `${path.join(
      __dirname,
      '/../../',
      config.path,
      '**',
      '**.ts',
    )}`;
    execSync(`yarn prettify "${folderPathTSFiles}"`);
    return true;
  });
  plop.setActionType('backup', (_, config) => {
    fs.copyFileSync(
      path.join(__dirname, config.path, config.file),
      path.join(
        __dirname,
        config.path,
        `${config.file}.${BACKUPFILE_EXTENSION}`,
      ),
      'utf8',
    );
    return path.join(
      __dirname,
      config.path,
      `${config.file}.${BACKUPFILE_EXTENSION}`,
    );
  });
};

module.exports.BACKUPFILE_EXTENSION = BACKUPFILE_EXTENSION;
