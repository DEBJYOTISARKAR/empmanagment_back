const jwt = require("jsonwebtoken");
const { db } = require("../database/db");

const JWT_SECRET = "UJHNBGVCtiwcvgtnkmnAUNGVWC123450984@#";

const addEmployee = (req, res) => {
  const {
    userId,
    name,
    gender,
    bloodGroup,
    presentAddress,
    permanentAddress,
    policeStation,
    postOffice,
    email,
    contactNo,
    alternateMobile,
    dob,
    religion,
    caste,
    nationality,
    maritalStatus,
    aadhaarNo,
    panNo,
    voterCardNo,
    fatherName,
    motherName,
    guardianName,
    guardianMobile,
    bankAccountNo,
    bankName,
    bankBranchAddress,
    ifscCode,
    secondarySchool,
    secondaryPassoutYear,
    higherSecondarySchool,
    higherSecondaryStream,
    higherSecondaryPassoutYear,
    graduationCollege,
    graduationStream,
    graduationPassoutYear,
    postGraduationCollege,
    postGraduationStream,
    postGraduationPassoutYear,
    lastCompany,
    leavingDate,
    workExperience,
  } = req.body;

  // Uploaded files
  const passportPhoto = req.files?.passportPhoto?.[0]?.path || null;

  const birthCertificate = req.files?.birthCertificate?.[0]?.path || null;

  const aadhaarCard = req.files?.aadhaarCard?.[0]?.path || null;

  const panCard = req.files?.panCard?.[0]?.path || null;

  const voterCard = req.files?.voterCard?.[0]?.path || null;

  const bankPassbook = req.files?.bankPassbook?.[0]?.path || null;

  const experienceLetter = req.files?.experienceLetter?.[0]?.path || null;

  const sql = `
    UPDATE employee_registration SET
      name = ?,
      gender = ?,
      blood_group = ?,
      present_address = ?,
      permanent_address = ?,
      police_station = ?,
      post_office = ?,
      alternate_contact_number = ?,
      dob = ?,
      religion = ?,
      category = ?,
      nationality = ?,
      marital_status = ?,
      aadhaar_number = ?,
      pan_number = ?,
      voter_card_number = ?,
      father_name = ?,
      mother_name = ?,
      local_guardian_name = ?,
      local_guardian_mobile_number = ?,
      bank_account_number = ?,
      bank_name = ?,
      bank_branch_address = ?,
      IFSC_code = ?,
      secondary_school_name = ?,
      secondary_exam_passout_year = ?,
      higher_secondary_school_name = ?,
      higher_secondary_stream = ?,
      higher_secondary_passout_year = ?,
      graduation_college_name = ?,
      graduation_stream = ?,
      graduation_passout_year = ?,
      post_graduation_college_name = ?,
      post_graduation_stream = ?,
      post_graduation_passout_year = ?,
      last_company_name = ?,
      date_leaving_last_company = ?,
      work_experience_details = ?,
      Passport_photo = ?,
      birth_certificate = ?,
      aadhaar_card_photo = ?,
      pan_card_photo = ?,
      voter_card_photo = ?,
      Bank_passbook_photo = ?,
      work_experience_doc = ?,
      submission_date = NOW(),
    status = 1
    WHERE id = ?
  `;

  const values = [
    name,
    gender,
    bloodGroup,
    presentAddress,
    permanentAddress,
    policeStation,
    postOffice,
    alternateMobile,
    dob,
    religion,
    caste,
    nationality,
    maritalStatus,
    aadhaarNo,
    panNo,
    voterCardNo,
    fatherName,
    motherName,
    guardianName,
    guardianMobile,
    bankAccountNo,
    bankName,
    bankBranchAddress,
    ifscCode,
    secondarySchool,
    secondaryPassoutYear,
    higherSecondarySchool,
    higherSecondaryStream,
    higherSecondaryPassoutYear,
    graduationCollege,
    graduationStream,
    graduationPassoutYear,
    postGraduationCollege,
    postGraduationStream,
    postGraduationPassoutYear,
    lastCompany,
    leavingDate,
    workExperience,
    passportPhoto,
    birthCertificate,
    aadhaarCard,
    panCard,
    voterCard,
    bankPassbook,
    experienceLetter,
    userId,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Update error:", err);
      return res.status(500).json({
        success: false,
        error: err.message,
      });
    }

    res.status(201).json({
      success: true,
      message: "Employee submited successfully",
    });
  });
};

const employee_registration_with_mail_number = (req, res) => {
  const { email, contactNumber } = req.body;

  if (!email || !contactNumber) {
    return res.status(400).json({
      success: false,
      message: "Email and Contact Number are required",
    });
  }

  // Check existing user
  const checkSql = `
    SELECT id
    FROM employee_registration
    WHERE email_id = ? OR contact_number = ?
  `;

  db.query(checkSql, [email, contactNumber], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        success: false,
        error: err.message,
      });
    }

    if (results.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email or Contact Number already exists",
      });
    }

    // Insert employee registration
    const insertSql = `
      INSERT INTO employee_registration
      (email_id, contact_number)
      VALUES (?, ?)
    `;

    db.query(insertSql, [email, contactNumber], (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          success: false,
          error: err.message,
        });
      }

      // Last inserted ID
      const userID = result.insertId;

      // Generate 6-digit OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();

      // Insert OTP
      const otpSql = `
        INSERT INTO otp
        (otp, contact_number, userID)
        VALUES (?, ?, ?)
      `;

      db.query(otpSql, [otp, contactNumber, userID], (otpErr, otpResult) => {
        if (otpErr) {
          console.error(otpErr);
          return res.status(500).json({
            success: false,
            error: otpErr.message,
          });
        }

        // Generate JWT token
        const token = jwt.sign(
          {
            id: userID,
            email: email,
          },
          JWT_SECRET,
          { expiresIn: "1h" },
        );

        return res.status(201).json({
          success: true,
          message: "Registration successful",
          userID,
          token,

          // Remove in production
          otp,
        });
      });
    });
  });
};

const verifyOtp = (req, res) => {
  const { otp } = req.body;

  const sql = "SELECT * FROM otp WHERE otp = ?";

  db.query(sql, [otp], (err, otpResults) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    if (otpResults.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    const userID = otpResults[0].userID;

    const userSql = `
      SELECT id, email_id, contact_number
      FROM employee_registration
      WHERE id = ?
    `;

    db.query(userSql, [userID], (err, userResults) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      if (userResults.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      const user = userResults[0];

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email_id,
        },
        JWT_SECRET,
        { expiresIn: "1d" },
      );

      return res.json({
        success: true,
        message: "OTP verified successfully",
        id: user.id,
        email: user.email_id,
        contactNumber: user.contact_number,
        token,
      });
    });
  });
};

const getEmployeeById = (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT
      *
    FROM employee_registration
    WHERE id = ?
  `;

  db.query(sql, [id], (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err.message,
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: results[0],
    });
  });
};

const sendOtp = (req, res) => {
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({
      success: false,
      message: "UserID is required",
    });
  }

  // Check user exists
  const sql = `
    SELECT *
    FROM employee_registration
    WHERE id = ? OR email_id = ?
  `;

  db.query(sql, [userId, userId], (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err.message,
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const user = results[0];

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const otpSql = `
      INSERT INTO otp
      (otp, contact_number, userID)
      VALUES (?, ?, ?)
    `;

    db.query(otpSql, [otp, user.contact_number, user.id], (err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          error: err.message,
        });
      }

      // TODO: Send SMS here

      console.log("OTP:", otp);

      return res.json({
        success: true,
        message: "OTP sent successfully",
      });
    });
  });
};

const verifyOtpFrorLogin = (req, res) => {
  const { otp } = req.body;

  const sql = `
    SELECT *
    FROM otp
    WHERE otp = ?
    ORDER BY id DESC
    LIMIT 1
  `;

  db.query(sql, [otp], (err, otpResults) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    if (otpResults.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    const userID = otpResults[0].userID;

    const userSql = `
      SELECT *
      FROM employee_registration
      WHERE id = ?
    `;

    db.query(userSql, [userID], (err, users) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      const user = users[0];

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email_id,
        },
        JWT_SECRET,
        { expiresIn: "1d" },
      );

      return res.json({
        success: true,
        message: "OTP verified successfully",
        token,
        id: user.id,
        email: user.email_id,
      });
    });
  });
};

module.exports = {
  addEmployee,
  employee_registration_with_mail_number,
  verifyOtp,
  getEmployeeById,
  sendOtp,
  verifyOtpFrorLogin,
};
