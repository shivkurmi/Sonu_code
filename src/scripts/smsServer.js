import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const sendSMS = async (to, message) => {
  try {
    const response = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to,
    });

    return {
      success: true,
      messageSid: response.sid,
      status: response.status,
    };
  } catch (error) {
    console.error("SMS Error:", error.message);
    throw error;
  }
};

export default sendSMS;