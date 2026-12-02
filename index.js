const express = require("express")
const app = express()
require("dotenv").config()

app.use(express.json())
app.use(express.static("public"))

const userRoutes = require("./server/routes/user")
const categoryRoutes = require("./server/routes/category");

// CORS middleware
app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  next();
});

app.use('/user', userRoutes);
app.use("/category", categoryRoutes);

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server listening on port ${PORT}!`))