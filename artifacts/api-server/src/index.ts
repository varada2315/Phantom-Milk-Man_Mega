import app from "./app";
import { logger } from "./lib/logger";
import { db, usersTable, readingsTable } from "@workspace/db";
import bcrypt from "bcryptjs";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

async function seedAdminUser() {
  try {
    const existing = await db.select().from(usersTable).limit(1);
    if (existing.length === 0) {
      const hashedPassword = await bcrypt.hash("1234", 10);
      await db.insert(usersTable).values({
        username: "admin",
        email: "admin@phantom.local",
        password: hashedPassword,
      });
      logger.info("Default admin user created (username: admin, password: 1234)");
    }
  } catch (err) {
    logger.error({ err }, "Failed to seed admin user");
  }
}

async function seedReadings() {
  try {
    const existing = await db.select().from(readingsTable).limit(1);
    if (existing.length === 0) {
      const now = new Date();
      const ago = (mins: number) => new Date(now.getTime() - mins * 60 * 1000);
      await db.insert(readingsTable).values([
        { name: "Sample X-001", impedance: 88.4,  temperature: 30.2, pH: 6.72, microbial: 60,   status: "Fresh",      confidence: 99.3, timestamp: ago(45) },
        { name: "Batch A-101",  impedance: 95.7,  temperature: 31.4, pH: 6.80, microbial: 110,  status: "Fresh",      confidence: 97.9, timestamp: ago(40) },
        { name: "Batch B-202",  impedance: 128.6, temperature: 32.7, pH: 6.45, microbial: 420,  status: "Borderline", confidence: 82.5, timestamp: ago(35) },
        { name: "Batch C-303",  impedance: 215.3, temperature: 34.2, pH: 5.85, microbial: 1300, status: "Spoiled",    confidence: 93.8, timestamp: ago(30) },
        { name: "Batch D-404",  impedance: 102.1, temperature: 30.9, pH: 6.90, microbial: 85,   status: "Fresh",      confidence: 98.2, timestamp: ago(25) },
        { name: "Batch E-505",  impedance: 165.9, temperature: 33.5, pH: 6.20, microbial: 600,  status: "Borderline", confidence: 80.4, timestamp: ago(20) },
        { name: "Batch F-606",  impedance: 248.7, temperature: 34.8, pH: 5.70, microbial: 1700, status: "Spoiled",    confidence: 91.6, timestamp: ago(15) },
        { name: "Batch G-707",  impedance: 110.3, temperature: 31.1, pH: 6.78, microbial: 140,  status: "Fresh",      confidence: 96.1, timestamp: ago(10) },
        { name: "Batch H-808",  impedance: 142.8, temperature: 33.0, pH: 6.35, microbial: 500,  status: "Borderline", confidence: 83.7, timestamp: ago(5) },
        { name: "Batch I-909",  impedance: 280.5, temperature: 34.6, pH: 5.60, microbial: 1900, status: "Spoiled",    confidence: 94.9, timestamp: now },
      ]);
      logger.info("Sample readings seeded (10 records)");
    }
  } catch (err) {
    logger.error({ err }, "Failed to seed readings");
  }
}

app.listen(port, async (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");
  await seedAdminUser();
  await seedReadings();
});
