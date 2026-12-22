
import axios from "axios";
const sendSMS = async (phone, message) => {
  try {
    const response = await axios.post(
      `${process.env.EKMESSAGE_BASE_URL}/messages`,
      {
        recipients: [phone],
        text: message
      },
      {
        headers: {
          "X-API-Key": process.env.EKMESSAGE_API_KEY,
          "Content-Type": "application/json",
          "Idempotency-Key": `sms-${Date.now()}`
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      "EkMessage Error:",
      error.response?.data || error.message
    );

    throw new Error("Unable to send SMS");
  }
};

export default  sendSMS;