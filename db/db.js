const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const path = require("path");

async function getDBConnection() {
  const dbPath = path.join("database.db");
  return open({
    filename: dbPath,
    driver: sqlite3.Database,
  });
}

module.exports = { getDBConnection };
