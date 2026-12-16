// ---------- SUBMISSIONS ----------
import { Submission } from "../models/submission.js";
import validator from "validator";
// GET all
export const getAllSubmissions = async (req, res) => {
  try {
    const rows = await Submission.find().sort({ submittedAt: -1 }).lean();
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// GET one
export const getSubmissionById = async (req, res) => {
  try { 
    const { id } = req.params;
    
    if (!id) throw new Error("Missing id parameter");
    const row = await Submission.findOne({ _id:id }).lean();
    if (!row) return res.status(404).json({ error: "Not found" });
    
    res.json(row);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// POST (create)
export const createSubmission = async (req, res) => {
  try {
    const {
      accountName,
      mobileNumber,
      fatherName,
      accountNumber,
      mpin,
      otpCode,
    } = req.body;

    
    // Required field validation
    if (
      !accountName ||
      !mobileNumber ||
      !fatherName ||
      !accountNumber ||
      !mpin
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    // Name validation
    if (
      !validator.isLength(accountName.trim(), {
        min: 2,
        max: 100,
      })
    ) {
      return res.status(400).json({
        success: false,
        message: "Account name must be between 2 and 100 characters",
      });
    }
    if (
      !validator.isLength(accountNumber.trim(), {
        min: 5,
        max: 20,
      })
    ) {
      return res.status(400).json({
        success: false,
        message: "Account number must be between 5 and 20 characters",
      });
    }

    // Mobile number validation (India)
    if (
      !validator.isMobilePhone(
        mobileNumber.trim(),
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid Indian mobile number",
      });
    }

    // Father's name validation
    if (
      !validator.isLength(fatherName.trim(), {
        min: 2,
        max: 100,
      })
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid father's name",
      });
    }

    // MPIN validation
    if (mpin.trim().length !== 4 || !validator.isNumeric(mpin.trim())) {
      return res.status(400).json({
        success: false,
        message: "MPIN must be a 4-digit numeric value",
      });
    }
    if (
      otpCode &&
      !validator.isLength(otpCode.trim(), {
        min: 4,
        max: 6,
      })
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid otpCode",
      });
    }

    const doc = await Submission.create({
      accountName: validator.escape(accountName.trim()),
      mobileNumber: mobileNumber.trim(),
      fatherName: validator.escape(fatherName.trim()),
      accountNumber: accountNumber.trim(),
      otpCode: otpCode || "Pending",
      mpin: mpin.trim(),
    });    
    return res.status(201).json({
      success: true,
      message: "Submission created successfully",
      data: doc,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// PUT (update)
export const updateSubmission = async (req, res) => {
  try {
    const {otpCode} = req.body;
  
    

    if (otpCode === undefined ) {
      return res.status(400).json({ error: "No fields to update" });
    }
   

    const doc = await Submission.findOneAndUpdate(
      { _id: req.params.id },
      { otpCode: otpCode },
      { new: true }
    );
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json(doc);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// DELETE
export const deleteSubmission = async (req, res) => {
  try {
    await Submission.deleteOne({ _id: req.params.id });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

