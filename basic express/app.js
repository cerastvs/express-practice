const express = require("express");

const { query, validationResult } = require("express-validator");
const app = express();

app.use(express.json());

app.get("/hello", query("person").notEmpty(), (req, res) => {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return res.send(`Hello ${req.query.person}!`);
  }

  res.send("Hello page");
});

app.listen(3000);
