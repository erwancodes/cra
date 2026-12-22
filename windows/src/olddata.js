'use strict';
// Estran was called "Cra for Windows" up to 0.2.2, with its data in %APPDATA%\Cra. The first launch
// under the new name moves that folder, so nobody loses their spaces, sign-ins or extensions.

const fs = require('fs');
const path = require('path');

const has = (dir, ...p) => fs.existsSync(path.join(dir, ...p));
// Only a folder this app made: Cra's own Windows version, if one comes out, may use the same name.
const isOurs = (dir) => has(dir, 'sidebar.json') && has(dir, 'Partitions', 'cra');

// The folder to use. If the move fails (the old app still runs), the old folder serves until next time.
function dataFolder(appData) {
  const next = path.join(appData, 'Estran');
  const old = path.join(appData, 'Cra');
  if (has(next, 'sidebar.json') || !isOurs(old)) return next;
  try {
    if (fs.existsSync(next)) fs.rmdirSync(next); // only ever an empty one: rmdir refuses the rest
    fs.renameSync(old, next);
    return next;
  } catch { return old; }
}

module.exports = { dataFolder };
