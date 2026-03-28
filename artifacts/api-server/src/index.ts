import app from "./app";
import { logger } from "./lib/logger";
import { db, usersTable } from "@workspace/db";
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

app.listen(port, async (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");
  await seedAdminUser();
});
