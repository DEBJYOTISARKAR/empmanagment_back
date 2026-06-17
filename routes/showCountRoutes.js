const router = require("express").Router();
const {
getTotalCount,
} = require("../controllers/showCountController");

router.get("/get-totalCount", getTotalCount);

module.exports = router;
