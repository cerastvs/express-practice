const user = require("../mockDatabase");

module.exports = {
  render: (req, res) => {
    thisUser = user.searchUser(Number(req.query.uid));

    if (!thisUser) {
      res.render("error");
    }
    res.render("users", { uname: thisUser.userName });
  },
};
