users = [
  {
    uid: 1,
    userName: "Lieu Rik",
  },
  {
    uid: 2,
    userName: "Paul Ashley",
  },
  {
    uid: 3,
    userName: "John Danielle",
  },
  {
    uid: 3,
    userName: "Angelo",
  },
];

function searchUser(uid) {
  return users.find((users) => users.uid === uid);
}

module.exports = { searchUser };
