// import sendSMS from "../scripts/smsServer.js";
// const sendMessage = async (req, res) => {
//   try {
//     const { phone, message } = req.body;

//     if (!phone || !message) {
//       return res.status(400).json({
//         success: false,
//         message: "Phone and message are required",
//       });
//     }
    
//   const result = await sendSMS(phone, message);
//     res.status(200).json({
//       success: true,
//       message: "SMS submitted successfully",
//       data: result,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Unable to send SMS",
//     });
//   }
// };

// export default sendMessage;


// const crypto = require("crypto");
// const { sendSMS } = require("../services/smsService");
import sendSMS from "../scripts/smsServer";

// Send OTP
const sendMessage = async (req, res) => {
  try {
    const { mobile,message } = req.body;

    if (!/^9[678]\d{8}$/.test(mobile || "")) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid Nepali mobile number",
      });
    }


    await sendSMS(mobile, message);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default sendMessage;