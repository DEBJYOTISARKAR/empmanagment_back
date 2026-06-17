const router = require("express").Router();
const {
  getUserContact,
  addUserContact,
} = require("../controllers/userContactController");

router.get("/get-all", getUserContact);

router.post("/add", addUserContact);

module.exports = router;