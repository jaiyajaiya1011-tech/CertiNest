import express from "express";
import cors from "cors";
import PDFDocument from "pdfkit";
import { randomUUID } from "crypto";
import path from "path";
import { fileURLToPath } from "url";
import { ZipArchive } from "archiver";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "../public")));

interface CertificateData {
  organization: string;
  event: string;
  date: string;
  participants: string[];
}

function createCertificate(
  data: CertificateData,
  participant: string,
  certificateId: string
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      layout: "landscape",
      margin: 45
    });

    const chunks: Buffer[] = [];

    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    doc.rect(0, 0, 842, 595).fill("#f8fafc");

    doc.rect(20, 20, 802, 555)
      .lineWidth(5)
      .strokeColor("#1e3a8a")
      .stroke();

    doc.rect(32, 32, 778, 531)
      .lineWidth(1.5)
      .strokeColor("#d4a843")
      .stroke();

    doc.fillColor("#1e3a8a")
      .fontSize(34)
      .font("Helvetica-Bold")
      .text(data.organization.toUpperCase(), 70, 85, {
        align: "center",
        width: 702
      });

    doc.fillColor("#b48a32")
      .fontSize(19)
      .font("Helvetica")
      .text("CERTIFICATE OF ACHIEVEMENT", 70, 165, {
        align: "center",
        width: 702
      });

    doc.fillColor("#334155")
      .fontSize(16)
      .text("This certificate is proudly presented to", 70, 220, {
        align: "center",
        width: 702
      });

    doc.fillColor("#1e3a8a")
      .fontSize(32)
      .font("Helvetica-Bold")
      .text(participant, 70, 260, {
        align: "center",
        width: 702
      });

    doc.moveTo(180, 305)
      .lineTo(662, 305)
      .lineWidth(1)
      .strokeColor("#d4a843")
      .stroke();

    doc.fillColor("#334155")
      .fontSize(16)
      .font("Helvetica")
      .text("For successfully participating in", 70, 330, {
        align: "center",
        width: 702
      });

    doc.fillColor("#1e3a8a")
      .fontSize(23)
      .font("Helvetica-Bold")
      .text(data.event, 70, 365, {
        align: "center",
        width: 702
      });

    doc.fillColor("#475569")
      .fontSize(12)
      .font("Helvetica")
      .text(`Date: ${data.date}`, 70, 440, {
        align: "center",
        width: 702
      });

    doc.fillColor("#64748b")
      .fontSize(10)
      .text(`Certificate ID: ${certificateId}`, 70, 510, {
        align: "center",
        width: 702
      });

    doc.end();
  });
}

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "CertiNest API is running!"
  });
});

app.post("/api/certificates/generate", async (req, res) => {
  try {
    const { organization, event, date, participants } =
      req.body as CertificateData;

    if (
      typeof organization !== "string" ||
      typeof event !== "string" ||
      typeof date !== "string" ||
      !organization.trim() ||
      !event.trim() ||
      !date.trim() ||
      !Array.isArray(participants) ||
      participants.length === 0 ||
      participants.length > 500
    ) {
      res.status(400).json({
        success: false,
        message: "Please provide valid details and at least one participant. Maximum 500 participants."
      });
      return;
    }

    const names = participants.map((name) =>
      typeof name === "string" ? name.trim() : ""
    );

    if (names.some((name) => !name || name.length > 100)) {
      res.status(400).json({
        success: false,
        message: "Every participant must have a valid name (maximum 100 characters)."
      });
      return;
    }

    const archive = new ZipArchive({
  zlib: { level: 6 }
});

    res.setHeader("Content-Type", "application/zip");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="CertiNest-Certificates.zip"'
    );

    archive.on("error", (error: Error) => {
      console.error("ZIP error:", error);

      if (!res.headersSent) {
        res.status(500).end("Unable to create ZIP file");
      } else {
        res.destroy(error);
      }
    });

    archive.pipe(res);

    for (const name of names) {
      const certificateId = `CN-${randomUUID().slice(0, 8).toUpperCase()}`;

      const pdf = await createCertificate(
        { organization, event, date, participants: names },
        name,
        certificateId
      );

      const safeName = name.replace(/[^a-z0-9_-]/gi, "_");

      archive.append(pdf, {
        name: `${safeName}-${certificateId}.pdf`
      });
    }

    await archive.finalize();

  } catch (error) {
    console.error("Certificate generation error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Certificate generation failed."
      });
    } else {
      res.destroy();
    }
  }
});

app.listen(PORT, () => {
  console.log(`CertiNest running at http://localhost:${PORT}`);
});