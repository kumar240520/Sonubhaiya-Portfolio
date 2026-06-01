import nodemailer from "nodemailer";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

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

  const mailUser = process.env.MAIL_USER;
  const mailPass = process.env.MAIL_PASS?.replace(/\s/g, "");
  const contactTo = process.env.CONTACT_TO || mailUser;

  if (!mailUser || !mailPass || !contactTo) {
    return { status: 500, message: "Mail service is not configured." };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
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
};
