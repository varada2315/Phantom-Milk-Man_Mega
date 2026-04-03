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
        { name: "Sample X-001", impedance: 275.2, temperature: 4.1, pH: 6.72, microbial: 65,   status: "Fresh",      confidence: 99.1, timestamp: ago(45) },
        { name: "Batch A-101",  impedance: 262.8, temperature: 4.3, pH: 6.85, microbial: 110,  status: "Fresh",      confidence: 97.8, timestamp: ago(40) },
        { name: "Batch B-202",  impedance: 198.6, temperature: 5.7, pH: 6.45, microbial: 420,  status: "Borderline", confidence: 81.4, timestamp: ago(35) },
        { name: "Batch C-303",  impedance: 102.3, temperature: 8.3, pH: 5.85, microbial: 1350, status: "Spoiled",    confidence: 93.5, timestamp: ago(30) },
        { name: "Batch D-404",  impedance: 255.7, temperature: 3.8, pH: 6.90, microbial: 80,   status: "Fresh",      confidence: 98.6, timestamp: ago(25) },
        { name: "Batch E-505",  impedance: 165.9, temperature: 6.4, pH: 6.25, microbial: 580,  status: "Borderline", confidence: 79.9, timestamp: ago(20) },
        { name: "Batch F-606",  impedance: 120.4, temperature: 8.8, pH: 5.70, microbial: 1600, status: "Spoiled",    confidence: 91.2, timestamp: ago(15) },
        { name: "Batch G-707",  impedance: 230.1, temperature: 4.5, pH: 6.78, microbial: 140,  status: "Fresh",      confidence: 95.7, timestamp: ago(10) },
        { name: "Batch H-808",  impedance: 185.3, temperature: 5.9, pH: 6.35, microbial: 500,  status: "Borderline", confidence: 83.2, timestamp: ago(5) },
        { name: "Batch I-909",  impedance: 95.6,  temperature: 9.1, pH: 5.60, microbial: 1800, status: "Spoiled",    confidence: 94.8, timestamp: now },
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
