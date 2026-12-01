// Loads the behind-the-gate lot dataset for /treats and /lights.
// Plaintext outlines live in the AES-GCM blob api/_treat-homes.enc (committed).
// Decrypt with Vercel/local env HOMES_DATA_KEY — never commit that key.
//
// Tests set TESORO_HOMES_FIXTURE=1 (see scripts/fixtures/homes-mini.js).
// Regenerate: HOMES_DATA_KEY=… HOME_ID_SALT=… node scripts/treat-homes.mjs

const { loadHomesData } = require("./_homes-crypto.js");

let cached = null;
let loadError = null;

function load() {
  if (cached) return cached;
  if (loadError) throw loadError;
  try {
    cached = loadHomesData();
    return cached;
  } catch (e) {
    loadError = e;
    throw e;
  }
}

// Drop-in object: DATA.homes / DATA.streets work once HOMES_DATA_KEY (or the
// test fixture env) is set. Access before that throws a clear error.
module.exports = new Proxy(
  { load },
  {
    get(target, prop) {
      if (prop in target) return target[prop];
      return load()[prop];
    },
  }
);
