// import twilio from "twilio";

// const client = twilio(
//   process.env.TWILIO_ACCOUNT_SID,
//   process.env.TWILIO_AUTH_TOKEN
// );

// const sendSMS = async (to, message) => {
//   try {
//     const response = await client.messages.create({
//       body: message,
//       from: process.env.TWILIO_PHONE_NUMBER,
//       to: to,
//     });

//     return {
//       success: true,
//       messageSid: response.sid,
//       status: response.status,
//     };
//   } catch (error) {
//     console.error("SMS Error:", error.message);
//     throw error;
//   }
// };

// export default sendSMS;


import axios from "axios";

const sendSMS = async (mobile, message) => {
  try {
    const response = await axios.post(
      process.env.SOCIAIR_SMS_URL,
      {
        mobile,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.SOCIAIR_API_TOKEN}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      "Sociair SMS Error:",
      error.response?.data || error.message
    );

    throw new Error("Failed to send SMS");
  }
};

export default sendSMS;