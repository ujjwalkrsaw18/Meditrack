const express = require("express");
const productRoutes = require("./routes/productRoutes");
const studentRoutes = require("./routes/studentRoute");

const app = express();
const port = 5050;

app.use(express.json());
app.use("/api", studentRoutes);
app.use("/spi", productRoutes);

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
