import sendSMS from "../scripts/smsServer.js";
const sendMessage = async (req, res) => {
  try {
    const { phone, message } = req.body;

    if (!phone || !message) {
      return res.status(400).json({
        success: false,
        message: "Phone and message are required",
      });
    }
    
  const result = await sendSMS(phone, message);
    res.status(200).json({
      success: true,
      message: "SMS submitted successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to send SMS",
    });
  }
};

export default sendMessage;