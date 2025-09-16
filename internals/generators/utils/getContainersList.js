const util = require('util');
const { exec } = require('child_process');

const execProm = util.promisify(exec);

async function runShellCommand(command) {
  try {
    return await execProm(command);
  } catch (ex) {
    return ex;
  }
  // if (Error[Symbol.hasInstance](result)) return;
}

async function getContainersList(servicePath) {
  const { stdout } = await runShellCommand(`ls src/containers`);
  const list = ((stdout || '').split('\n') || []).filter((item) => !!item);
  return list;
}

module.exports = { getContainersList };
