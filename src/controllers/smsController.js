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
import sendSMS from "../services/ekMessageService.js";

// Send OTP


const sendMessage = async (req, res) => {
  try {
    const { phone, message } = req.body;

    if (!phone || !message) {
      return res.status(400).json({
        success: false,
        message: "Phone and message are required"
      });
    }

    // Nepal mobile number: 10 digits
    if (!/^9[0-9]{9}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Nepali mobile number"
      });
    }

    const result = await sendSMS(phone, message);

    return res.status(200).json({
      success: true,
      message: "SMS accepted",
      data: result.data
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export default sendMessage;