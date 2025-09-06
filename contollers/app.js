const express = require("express");
const app = express();
const fs = require("fs");
const authorRouter = require("./routes/authorRouter");

app.set("view engine", "ejs");
app.use("/authors", authorRouter);

app
  .get("/", (req, res) => {
    res.render("index");
  })
  .listen(3000);
