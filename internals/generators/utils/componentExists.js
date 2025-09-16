/**
 * componentExists
 *
 * Check whether the given component exist in either the components or containers directory
 */

const fs = require('fs');
const path = require('path');
const pageComponents = fs.readdirSync(path.join(__dirname, '../../../'));
// const pageContainers = fs.readdirSync(path.join(__dirname, '../../../'));
// const components = pageComponents.concat(pageContainers);

const components = pageComponents;
// const components = pageComponents.map(
//   (comName) => comName.charAt(0).toUpperCase() + comName.slice(1)
// );

function componentExists(comp) {
  return components.indexOf(comp) >= 0;
  // return components.indexOf(comp.charAt(0).toUpperCase() + comp.slice(1)) >= 0;
}

module.exports = componentExists;
