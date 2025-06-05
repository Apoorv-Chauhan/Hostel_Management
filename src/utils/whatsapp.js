import axios from "axios";

const sendWhatsappMessage = async (to, name, roomNo) => {
  try {
    const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_ID;
    const TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;

    await axios.post(
      `https://graph.facebook.com/v19.0/${PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: `91${to}`,
        type: "template",
        template: {
          name: "student_registration_success", 
          language: { code: "en" },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: name },
                { type: "text", text: roomNo }
              ]
            }
          ]
        }
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );
  } catch (error) {
    console.error("WhatsApp Message Error:", error.response?.data || error.message);
  }
};

export default sendWhatsappMessage;
