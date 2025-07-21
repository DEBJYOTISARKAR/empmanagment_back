const router = require("express").Router();
const userRoutes = require("./userRoutes");
const blogsRoutes = require("./blogsRoutes");
const subscriptionRoutes = require("./subscriptionRoutes");
const showCountRoutes = require("./showCountRoutes");
const userContactRoutes = require("./userContactRoutes");

router.use("/users", userRoutes);
router.use("/blogs", blogsRoutes);
router.use("/subscription", subscriptionRoutes);
router.use("/showCount", showCountRoutes);
router.use("/userContact", userContactRoutes);

module.exports = router;
