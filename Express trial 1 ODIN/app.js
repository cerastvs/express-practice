const express = require("express");

const app = express();
const newRouter = require("./routes/newRouter");
const indexRouter = require("./routes/indexRouter");
const path = require("path");

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.use("/new", newRouter);
app.use("/", indexRouter);

app.listen(3000);
