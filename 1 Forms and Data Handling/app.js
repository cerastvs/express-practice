function endsWithGmail(inp) {
  if (inp.endsWith("@gmail.com")) return true;

  return false;
}
function hasNoSpace(inp) {
  for (inps of inp) {
    if (inps == " ") return false;
  }
  return true;
}

const hasNoNumbers = (inp) => !/\d/.test(inp);

const { body, validationResult } = require("express-validator");
const express = require("express");
const app = express();
const path = require("path");
const bodyParser = require("body-parser");

// this will use urlencoded() in every request that parses URL-encoded data from your form
// the extended: false will only allow simple key value pair () in our case it's {firstname: value, email: value}
// and NOT {user: {firstname: value, email: value}}
app.use(bodyParser.urlencoded({ extended: false }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app
  .get("/", (req, res) => {
    res.render("form");
  })
  .listen(3000);

app.post(
  "/",
  //THESE ARE ARRAYS OF MIDDLEWARE
  //the function inside the CUSTOM() these are the validators we've just created
  //while pre-created functions are simply chained (e.g notEmpty())
  [
    body("firstname")
      .custom(hasNoNumbers)
      .withMessage("numbers are not allowed"),
    body("email").custom(hasNoSpace).withMessage("spaces are not allowed"),
    body("email").custom(endsWithGmail).withMessage("your Gmail is not valid"),
    body("name").notEmpty().withMessage("Name cannot be empty"),
  ],
  (req, res) => {
    //this will store all the possible errors that might be found in our request
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    const { firstname, email } = req.body;
    res.render("welcome", { firstname, email });
  }
);
