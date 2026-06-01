import { sendContactMail } from "./send-contact-mail.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const result = await sendContactMail(req.body || {});
    return res.status(result.status).json({ message: result.message });
  } catch (error) {
    console.error("Contact API error:", error);
    return res.status(500).json({ message: "Failed to send message." });
  }
}
