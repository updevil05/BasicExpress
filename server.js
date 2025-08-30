const express = require("express");
const productsRouter = require("./routes/products");
const app = express();
const port = 8000;
app.use(express.static("public"));

app.listen(port, () => {
  console.log("server online");
});
app.use("/api/products", productsRouter);

app
  .listen(port, () => {
    console.log(`Server running`);
  })
  .on("error", (err) => {
    console.error("Failed to start server:", err);
  });
