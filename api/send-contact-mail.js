import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const getEnvVars = () => {
  let mailUser = process.env.MAIL_USER || process.env.VITE_MAIL_USER;
  let mailPass = process.env.MAIL_PASS || process.env.VITE_MAIL_PASS;
  let contactTo = process.env.CONTACT_TO || process.env.VITE_CONTACT_TO;

  try {
    const envPath = path.resolve(process.cwd(), ".env");
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, "utf8");
      content.split(/\r?\n/).forEach((line) => {
        const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
          const key = match[1];
          let value = (match[2] || "").trim();
          if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
            value = value.slice(1, -1);
          }
          if (key === "MAIL_USER") mailUser = value || mailUser;
          if (key === "MAIL_PASS") mailPass = value || mailPass;
          if (key === "CONTACT_TO") contactTo = value || contactTo;
        }
      });
    }
  } catch (e) {
    // Fallback to process.env
  }

  mailPass = mailPass?.replace(/\s/g, "");
  contactTo = contactTo || mailUser;
  return { mailUser, mailPass, contactTo };
};

export const sendContactMail = async ({ name = "", email = "", message = "" }) => {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    return { status: 400, message: "All fields are required." };
  }

  if (!emailPattern.test(trimmedEmail)) {
    return { status: 400, message: "Please enter a valid email." };
  }

  if (trimmedMessage.length > 4000) {
    return { status: 400, message: "Message is too long." };
  }

  const { mailUser, mailPass, contactTo } = getEnvVars();

  if (!mailUser || !mailPass || !contactTo) {
    return { status: 500, message: "Mail service is not configured." };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: mailUser,
        pass: mailPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${mailUser}>`,
      to: contactTo,
      replyTo: trimmedEmail,
      subject: `Portfolio inquiry from ${trimmedName}`,
      text: `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`,
      html: `
        <h2>New portfolio inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(trimmedName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(trimmedEmail)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(trimmedMessage).replaceAll("\n", "<br />")}</p>
      `,
    });

    return { status: 200, message: "Message sent successfully." };
  } catch (error) {
    console.error("Nodemailer Error:", error);
    if (error.code === "EAUTH" || error.responseCode === 535) {
      return { 
        status: 500, 
        message: "Gmail Authentication Error: The App Password in .env is invalid or expired. Please generate a new 16-character Gmail App Password." 
      };
    }
    return { status: 500, message: error.message || "Failed to send message." };
  }
};
