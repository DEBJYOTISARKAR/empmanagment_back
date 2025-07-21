const router = require("express").Router();
const {
  getBlog,
  addBlog,
  getBlogDetails,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogsController");
const { upload } = require("../middlewares/uploadMiddleware");

router.get("/get-blogs", getBlog);

router.post("/add-blog", upload.single("file"), addBlog);

router.get("/get-blog-details/:id", getBlogDetails);

router.post("/update-blog/:id", upload.single("file"), updateBlog);

router.delete("/delete-blog/:id", deleteBlog);

module.exports = router;
