const router = require("express").Router();
const {
  getSubscription,
  addSubscription,
} = require("../controllers/subscriptionController");

router.get("/get-subscription", getSubscription);

router.post("/add-subscription", addSubscription);

module.exports = router;
