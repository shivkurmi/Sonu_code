import dotenv from "dotenv";
dotenv.config();
import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

async function testSMS() {
  try {
    const result = await client.messages.create({
      body: "https://www.facebook.com/Shivkurmi13",
      from: process.env.TWILIO_PHONE_NUMBER,
      // from: "8433376657", // Replace with your Twilio phone number
      to: "+919140845091", // Replace with your phone number
    });

    console.log("SMS request successful!");
    console.log("Message SID:", result.sid);
    console.log("Status:", result.status);

  } catch (error) {
    console.log("SMS sending failed!");
    console.log(error.message);
  }
}

testSMS();