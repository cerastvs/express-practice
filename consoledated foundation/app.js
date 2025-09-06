const express = require("express");
const path = require("path");

const app = express();
const userRoute = require("./routes/user");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use("/user", userRoute);

app.listen(3000);
