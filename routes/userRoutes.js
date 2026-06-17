const router = require("express").Router();
const {
  getAdminDetails,
} = require("../controllers/userController");

router.post("/admin/login", getAdminDetails);

module.exports = router;
