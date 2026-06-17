const router = require("express").Router();
const userRoutes = require("./userRoutes");
const blogsRoutes = require("./blogsRoutes");
const subscriptionRoutes = require("./subscriptionRoutes");
const showCountRoutes = require("./showCountRoutes");
const userContactRoutes = require("./userContactRoutes");
const employeeRoutes = require("./employeeRoutes");

router.use("/users", userRoutes);
router.use("/blogs", blogsRoutes);
router.use("/subscription", subscriptionRoutes);
router.use("/showCount", showCountRoutes);
router.use("/userContact", userContactRoutes);
router.use("/employee", employeeRoutes);

module.exports = router;
