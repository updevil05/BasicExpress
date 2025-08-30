const { vinyl } = require("./data.js");
const { getDBConnection } = require("./db/db.js");
async function seedTable() {
  const db = await getDBConnection();

  try {
    await db.exec("BEGIN TRANSACTION");
    for (const v of vinyl) {
      await db.run(
        `INSERT INTO products (title, artist, price, image, year, genre, stock)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [v.title, v.artist, v.price, v.image, v.year, v.genre, v.stock]
      );
    }
    await db.exec("COMMIT");
    console.log("All records inserted");
  } catch (err) {
    db.exec("ROLLBACK");
    console.log("ERR" + err);
  } finally {
    await db.close();
    console.log("Database connection close");
  }
}

seedTable();
