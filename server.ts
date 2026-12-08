import express from "express";
import path from "path";
import fs from "fs";
import { execSync } from "child_process";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";

// Function to ensure the 12.4MB testimonial video is downloaded & valid on startup
function ensureTestimonialVideo() {
  const fileId = "1H-ClnOmwT72bPBQavRGK7cjB69h50sTT";
  const publicDir = path.join(process.cwd(), "public");
  const targetPath = path.join(publicDir, "testimonial-video.mp4");
  const distPath = path.join(process.cwd(), "dist", "testimonial-video.mp4");

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const isValid = fs.existsSync(targetPath) && fs.statSync(targetPath).size > 10000000;

  if (!isValid) {
    console.log("[Video Sync] Video missing or truncated. Downloading full 12.4MB video from Google Drive...");
    const pythonScript = `
import urllib.request, re, ssl, os

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

file_id = '${fileId}'
url = f'https://drive.google.com/uc?export=download&id={file_id}'

req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
try:
    response = urllib.request.urlopen(req, context=ctx)
    content = response.read()

    if b'confirm=' in content or b'download_warning' in content or len(content) < 1000000:
        match = re.search(r'confirm=([0-9a-zA-Z_]+)', content.decode('utf-8', errors='ignore'))
        if match:
            token = match.group(1)
            url = f'https://drive.google.com/uc?export=download&confirm={token}&id={file_id}'
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
            response = urllib.request.urlopen(req, context=ctx)
            content = response.read()

    with open('${targetPath.replace(/\\/g, "/")}', 'wb') as f:
        f.write(content)
    print('Successfully saved video, size:', len(content))
except Exception as e:
    print('Video download error:', e)
`;
    try {
      execSync(`python3 -c "${pythonScript.replace(/"/g, '\\"')}"`);
    } catch (err) {
      console.error("[Video Sync] Python download error:", err);
    }
  }

  // Copy to dist folder if dist exists for production builds
  if (fs.existsSync(path.join(process.cwd(), "dist")) && fs.existsSync(targetPath)) {
    try {
      fs.copyFileSync(targetPath, distPath);
    } catch (err) {
      console.error("[Video Sync] Copy to dist error:", err);
    }
  }
}

async function startServer() {
  ensureTestimonialVideo();

  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  // Ensure uploads directory exists for static user-uploaded media
  const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }

  // Serve /uploads static directory
  app.use("/uploads", express.static(UPLOADS_DIR));
  if (fs.existsSync(path.join(process.cwd(), "dist", "uploads"))) {
    app.use("/uploads", express.static(path.join(process.cwd(), "dist", "uploads")));
  }

  // Serve public directory statically
  app.use(express.static(path.join(process.cwd(), "public")));
  if (fs.existsSync(path.join(process.cwd(), "dist"))) {
    app.use(express.static(path.join(process.cwd(), "dist")));
  }

  // API endpoint to upload media files and save as public server assets
  app.post(["/api/upload-media", "/api/upload-media/"], (req, res) => {
    res.setHeader("Content-Type", "application/json");
    try {
      const { fileData, fileName } = req.body || {};
      if (!fileData) {
        return res.status(400).json({ success: false, error: "Missing fileData payload" });
      }

      const matches = fileData.match(/^data:(.+);base64,(.+)$/);
      let buffer: Buffer;
      let ext = "jpg";

      if (matches && matches.length === 3) {
        const mime = matches[1];
        buffer = Buffer.from(matches[2], "base64");
        if (mime.includes("video/mp4") || mime.includes("mp4")) ext = "mp4";
        else if (mime.includes("video/webm")) ext = "webm";
        else if (mime.includes("video/mov") || mime.includes("quicktime")) ext = "mov";
        else if (mime.includes("image/png")) ext = "png";
        else if (mime.includes("image/gif")) ext = "gif";
        else if (mime.includes("image/webp")) ext = "webp";
        else if (mime.includes("image/svg")) ext = "svg";
        else ext = "jpg";
      } else {
        buffer = Buffer.from(fileData, "base64");
      }

      const safeName = `media_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${ext}`;
      const targetPath = path.join(UPLOADS_DIR, safeName);
      fs.writeFileSync(targetPath, buffer);

      // Also copy to dist/uploads if dist exists
      const distUploadsDir = path.join(process.cwd(), "dist", "uploads");
      if (fs.existsSync(path.join(process.cwd(), "dist"))) {
        if (!fs.existsSync(distUploadsDir)) {
          fs.mkdirSync(distUploadsDir, { recursive: true });
        }
        fs.writeFileSync(path.join(distUploadsDir, safeName), buffer);
      }

      return res.json({ success: true, url: `/uploads/${safeName}` });
    } catch (err: any) {
      console.error("Upload media endpoint error:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
  });
  const CUSTOM_FOLDERS_FILE = path.join(process.cwd(), "custom_folders.json");

  const BANNED_SERVER_FOLDER_IDS = new Set([
    "custom-folder-ai-designs-01",
    "lal-sweets-folder",
    "kirtilals-folder",
    "tradescribe-folder",
    "social-branding-folder",
    "sample-video-edit-3zero"
  ]);

  function filterServerFolders(folders: any[]): any[] {
    if (!Array.isArray(folders)) return [];
    return folders.filter((f) => {
      if (!f || !f.id) return false;
      if (BANNED_SERVER_FOLDER_IDS.has(f.id)) return false;
      if (
        f.id.startsWith("lal-") ||
        f.id.startsWith("kirtilals-") ||
        f.id.startsWith("tradescribe-") ||
        f.id.startsWith("social-")
      ) {
        return false;
      }
      return true;
    });
  }

  function getCustomFolders(): any[] {
    try {
      if (fs.existsSync(CUSTOM_FOLDERS_FILE)) {
        const parsed = JSON.parse(fs.readFileSync(CUSTOM_FOLDERS_FILE, "utf-8"));
        return filterServerFolders(parsed);
      }
    } catch (e) {
      console.error("Error reading custom_folders.json:", e);
    }
    return [];
  }

  function saveCustomFolders(folders: any[]) {
    try {
      const clean = filterServerFolders(folders);
      fs.writeFileSync(CUSTOM_FOLDERS_FILE, JSON.stringify(clean, null, 2));
    } catch (e) {
      console.error("Error saving custom_folders.json:", e);
    }
  }

  // API endpoint to fetch server-synced portfolio folders
  app.get(["/api/custom-folders", "/api/custom-folders/"], (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.json({
      success: true,
      folders: getCustomFolders()
    });
  });

  // API endpoint to save server-synced portfolio folders
  app.post(["/api/custom-folders", "/api/custom-folders/"], (req, res) => {
    res.setHeader("Content-Type", "application/json");
    try {
      const { folders } = req.body || {};
      if (Array.isArray(folders)) {
        saveCustomFolders(folders);
      }
      return res.json({ success: true, count: Array.isArray(folders) ? folders.length : 0 });
    } catch (err: any) {
      console.error("Custom folders API error:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // API endpoint to delete a specific folder on the server
  app.delete(["/api/custom-folders/:id", "/api/custom-folders/:id/"], (req, res) => {
    res.setHeader("Content-Type", "application/json");
    try {
      const folderId = req.params.id;
      const current = getCustomFolders();
      const updated = current.filter((f) => f.id !== folderId);
      saveCustomFolders(updated);
      return res.json({ success: true, message: `Folder ${folderId} deleted` });
    } catch (err: any) {
      console.error("Error deleting custom folder:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // Dedicated route to serve the testimonial video with proper HTTP Range and CORS support
  const serveVideo = (req: express.Request, res: express.Response) => {
    const candidatePaths = [
      path.join(process.cwd(), "public", "testimonial-video.mp4"),
      path.join(process.cwd(), "dist", "testimonial-video.mp4"),
      path.join(__dirname, "public", "testimonial-video.mp4"),
      path.join(__dirname, "testimonial-video.mp4")
    ];

    const foundPath = candidatePaths.find((p) => fs.existsSync(p));
    if (foundPath) {
      res.setHeader("Content-Type", "video/mp4");
      res.setHeader("Accept-Ranges", "bytes");
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Cache-Control", "public, max-age=86400");
      return res.sendFile(foundPath);
    }
    return res.status(404).send("Video not found");
  };

  app.get(["/testimonial-video.mp4", "/api/testimonial-video.mp4", "/portfolio/testimonial-video.mp4"], serveVideo);

  // File-backed local storage for contact form submissions
  const SUBMISSIONS_FILE = path.join(process.cwd(), "data_submissions.json");

  function getSubmissions() {
    try {
      if (fs.existsSync(SUBMISSIONS_FILE)) {
        return JSON.parse(fs.readFileSync(SUBMISSIONS_FILE, "utf-8"));
      }
    } catch (e) {
      console.error("Error reading submissions:", e);
    }
    return [];
  }

  function saveSubmission(submission: any) {
    const list = getSubmissions();
    list.unshift(submission);
    try {
      fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(list, null, 2));
    } catch (e) {
      console.error("Error saving submission:", e);
    }
  }

  // API endpoint for contact form submission
  app.post(["/api/contact", "/api/contact/"], async (req, res) => {
    res.setHeader("Content-Type", "application/json");
    try {
      const { name, email, whatsapp, company, message, meetingDate, meetingTime, meetingDuration } = req.body || {};

      if (!name || !email || !whatsapp || !message || !meetingDate || !meetingTime) {
        return res.status(400).json({
          success: false,
          error: "Name, email, WhatsApp number, message, meeting date, and meeting time are required fields.",
        });
      }

      const submission = {
        id: "SUB-" + Date.now(),
        name,
        email,
        whatsapp,
        company: company || "N/A",
        message,
        meetingDate,
        meetingTime,
        meetingDuration: meetingDuration || "30 mins",
        targetEmail: "withzeroa@gmail.com",
        timestamp: new Date().toISOString(),
        status: "received"
      };

      // Save submission to database/file
      saveSubmission(submission);

      let emailSent = false;
      let emailNotice = "";

      const smtpUser = process.env.SMTP_USER || "withzeroa@gmail.com";
      const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

      if (smtpPass) {
        try {
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: smtpUser,
              pass: smtpPass,
            },
          });

          await transporter.sendMail({
            from: `"${name}" <${smtpUser}>`,
            replyTo: email,
            to: "withzeroa@gmail.com",
            subject: `New Meeting & Inquiry from ${name} (${company || 'Individual'})`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #ffffff;">
                <h2 style="color: #111827; margin-top: 0; font-size: 20px;">New Project Inquiry & Google Calendar Meeting Request</h2>
                
                <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; margin: 16px 0;">
                  <h3 style="color: #166534; margin: 0 0 8px 0; font-size: 16px;">📅 Scheduled Google Calendar Meeting</h3>
                  <p style="color: #15803d; font-size: 15px; font-weight: bold; margin: 0;">
                    Date: ${meetingDate} | Time: ${meetingTime} (${meetingDuration || '30 mins'})
                  </p>
                </div>

                <p style="color: #374151; font-size: 14px; margin-bottom: 8px;"><strong>From:</strong> ${name} &lt;${email}&gt;</p>
                <p style="color: #374151; font-size: 14px; margin-bottom: 8px;"><strong>WhatsApp Number:</strong> ${whatsapp}</p>
                <p style="color: #374151; font-size: 14px; margin-bottom: 8px;"><strong>Company Name:</strong> ${company || 'N/A'}</p>
                
                <p style="color: #374151; font-size: 14px; margin-bottom: 8px;"><strong>Project Description / Message:</strong></p>
                <div style="background-color: #f9fafb; border-left: 4px solid #111827; padding: 14px; font-size: 14px; color: #1f2937; border-radius: 4px; margin-bottom: 20px;">
                  ${message.replace(/\n/g, '<br/>')}
                </div>
                <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
                <p style="font-size: 12px; color: #6b7280; margin: 0;">This email was sent from your With Zero contact form directly to <strong>withzeroa@gmail.com</strong>.</p>
              </div>
            `,
          });
          emailSent = true;
          emailNotice = "Email sent successfully to withzeroa@gmail.com!";
        } catch (mailErr: any) {
          console.error("Failed to send email via Gmail SMTP:", mailErr);
          emailNotice = "Form saved to inbox log. (SMTP notice: " + (mailErr.message || "check credentials") + ")";
        }
      } else {
        emailNotice = "Submission saved & logged for withzeroa@gmail.com.";
      }

      return res.json({
        success: true,
        message: "Thank you! Your message and WhatsApp number have been saved.",
        submissionId: submission.id,
        emailSent
      });
    } catch (error: any) {
      console.error("Contact API error:", error);
      return res.status(500).json({
        success: false,
        error: "Internal server error processing contact submission.",
      });
    }
  });

  // API endpoint to retrieve form submissions
  app.get(["/api/contact/submissions", "/api/contact/submissions/"], (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.json({
      success: true,
      targetEmail: "withzeroa@gmail.com",
      phone: "+8801933860050",
      submissions: getSubmissions(),
    });
  });

  // Vite middleware for dev / static serving for prod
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
