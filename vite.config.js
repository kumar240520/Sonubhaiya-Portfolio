import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";
import { sendContactMail } from "./api/send-contact-mail.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const readJsonBody = (req) =>
  new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });

    req.on("error", reject);
  });

const contactApiDevPlugin = () => ({
  name: "contact-api-dev",
  configureServer(server) {
    server.middlewares.use("/api/contact", async (req, res) => {
      res.setHeader("Content-Type", "application/json");

      if (req.method !== "POST") {
        res.statusCode = 405;
        res.end(JSON.stringify({ message: "Method not allowed" }));
        return;
      }

      try {
        const env = loadEnv(server.config.mode || "development", __dirname, "");
        if (env.MAIL_USER) process.env.MAIL_USER = env.MAIL_USER;
        if (env.MAIL_PASS) process.env.MAIL_PASS = env.MAIL_PASS;
        if (env.CONTACT_TO) process.env.CONTACT_TO = env.CONTACT_TO;

        const body = await readJsonBody(req);
        const result = await sendContactMail(body);
        res.statusCode = result.status;
        res.end(JSON.stringify({ message: result.message }));
      } catch (error) {
        console.error("Contact dev API error:", error);
        res.statusCode = 500;
        res.end(JSON.stringify({ message: "Failed to send message." }));
      }
    });
  },
});

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, "");
  process.env.MAIL_USER ||= env.MAIL_USER;
  process.env.MAIL_PASS ||= env.MAIL_PASS;
  process.env.CONTACT_TO ||= env.CONTACT_TO;

  return {
    server: {
      host: true,
      port: 5173,
    },
    preview: {
      host: true,
      port: 5173,
    },
    plugins: [contactApiDevPlugin(), react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
