const router = require("express").Router();

const {
  addEmployee,
  employee_registration_with_mail_number,
  verifyOtp, getEmployeeById,sendOtp,
  verifyOtpFrorLogin
} = require("../controllers/employeeController");
const { upload } = require("../middlewares/uploadMiddleware");

router.post(
  "/create",
  upload.fields([
    { name: "passportPhoto", maxCount: 1 },
    { name: "birthCertificate", maxCount: 1 },
    { name: "aadhaarCard", maxCount: 1 },
    { name: "panCard", maxCount: 1 },
    { name: "voterCard", maxCount: 1 },
    { name: "bankPassbook", maxCount: 1 },
    { name: "experienceLetter", maxCount: 1 },
  ]),
  addEmployee,
);
router.post(
  "/employee_registration_with_mail_number",
  employee_registration_with_mail_number,
);

router.post("/verify-otp", verifyOtp);
router.get("/get/:id", getEmployeeById);

router.post("/send-otp", sendOtp);
router.post("/verify-otp-login", verifyOtpFrorLogin);

module.exports = router;
