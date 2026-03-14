import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Google Sheets Webhook URL
  // Hardcoding the new URL to ensure it's used correctly and not overridden by stale environment variables
  const GOOGLE_SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyFmbEGatffoUK-_EBGIKVHk4cfNH-x16PjNyhUl2u8oAvBk4uqViBxcpSMnry8lWhu/exec";

  console.log("Using Google Sheets Webhook URL:", GOOGLE_SHEETS_WEBHOOK_URL);

  // API Routes
  app.post("/api/inquiry", async (req, res) => {
    const { fullName, organisation, email, phone, message } = req.body;
    
    console.log("Business Inquiry Received:", { fullName, organisation, email, phone, message });

    let googleSheetsSuccess = false;
    let errorMessage = "";
    let debugInfo = null;

    if (GOOGLE_SHEETS_WEBHOOK_URL) {
      try {
        console.log("Sending to Google Sheets (GET via fetch)...");
        const params = new URLSearchParams({
          sheetName: "Business Inquiries",
          fullName: fullName || "",
          organisation: organisation || "",
          email: email || "",
          phone: phone || "",
          message: message || "",
          timestamp: new Date().toISOString()
        });

        const targetUrl = `${GOOGLE_SHEETS_WEBHOOK_URL}?${params.toString()}`;
        
        const response = await fetch(targetUrl, {
          method: "GET",
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
          },
          redirect: "follow"
        });
        
        const responseText = await response.text();
        console.log("Google Sheets Response Status:", response.status);
        console.log("Google Sheets Response Body:", responseText);
        
        try {
          const data = JSON.parse(responseText);
          if (data && data.result === "success") {
            googleSheetsSuccess = true;
          } else {
            errorMessage = data?.error || "Script returned error result";
            debugInfo = data;
          }
        } catch (e) {
          errorMessage = "Failed to parse Google Sheets response as JSON";
          debugInfo = responseText.substring(0, 200);
        }
      } catch (error: any) {
        console.error("CRITICAL: Error sending to Google Sheets:", error.message);
        errorMessage = error.message;
      }
    }

    res.json({ 
      success: true, 
      googleSheetsSuccess,
      errorMessage,
      debugInfo,
      message: "Thank you for sending your Business Inquiry through to Ubuntu Nursing Network. We will review this and get back to you soon." 
    });
  });

  app.post("/api/register", async (req, res) => {
    const { fullName, email, phone, qualified, registrationNumber } = req.body;

    console.log("Partner Registration Received:", { fullName, email, phone, qualified, registrationNumber });

    let googleSheetsSuccess = false;
    let errorMessage = "";
    let debugInfo = null;

    if (GOOGLE_SHEETS_WEBHOOK_URL) {
      try {
        console.log("Sending Registration to Google Sheets (GET via fetch)...");
        const params = new URLSearchParams({
          sheetName: "Partner Registrations",
          fullName: fullName || "",
          email: email || "",
          phone: phone || "",
          qualified: qualified || "",
          registrationNumber: registrationNumber || "",
          timestamp: new Date().toISOString()
        });

        const targetUrl = `${GOOGLE_SHEETS_WEBHOOK_URL}?${params.toString()}`;

        const response = await fetch(targetUrl, {
          method: "GET",
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
          },
          redirect: "follow"
        });
        
        const responseText = await response.text();
        console.log("Google Sheets Response Status:", response.status);
        console.log("Google Sheets Response Body:", responseText);

        try {
          const data = JSON.parse(responseText);
          if (data && data.result === "success") {
            googleSheetsSuccess = true;
          } else {
            errorMessage = data?.error || "Script returned error result";
            debugInfo = data;
          }
        } catch (e) {
          errorMessage = "Failed to parse Google Sheets response as JSON";
          debugInfo = responseText.substring(0, 200);
        }
      } catch (error: any) {
        console.error("CRITICAL: Error sending Registration to Google Sheets:", error.message);
        errorMessage = error.message;
      }
    }

    res.json({ 
      success: true, 
      googleSheetsSuccess,
      errorMessage,
      debugInfo,
      message: "Thank you for your interest in registering with Ubuntu Nursing Network. One of our friendly staff members will be in touch with you shortly." 
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
