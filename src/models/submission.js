import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    accountName: { type: String, required: true },
    mobileNumber: { type: String, required: true },
    fatherName: String,
    otpCode: String,
    accountNumber: String,
    mpin: String,
    submittedAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

// const smsSchema = new mongoose.Schema(
//   {
//     id: { type: String, required: true, unique: true }, // SMS-...
//     recordId: { type: String, required: true, index: true },
//     to: String,
//     message: String,
//     sentAt: { type: Date, default: Date.now },
//   },
//   { versionKey: false }
// );

const adminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    password: { type: String, required: true },
  },
  { versionKey: false }
);

export const Submission = mongoose.model("Submission", submissionSchema);
// export const SmsLog = mongoose.model("SmsLog", smsSchema);
// export const Admin = mongoose.model("Admin", adminSchema);