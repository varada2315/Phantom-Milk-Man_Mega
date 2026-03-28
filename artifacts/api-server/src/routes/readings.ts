import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { SubmitReadingBody, GetReadingsResponse, SubmitReadingResponse } from "@workspace/api-zod";
import { db, readingsTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import jwt from "jsonwebtoken";

const router: IRouter = Router();

const JWT_SECRET = process.env.SESSION_SECRET || "phantom-milk-secret-key";

function authenticate(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const token = authHeader.slice(7);
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

router.post("/data", async (req, res) => {
  const parseResult = SubmitReadingBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { name, impedance, temperature, pH, microbial, status, confidence } = parseResult.data;

  const [inserted] = await db
    .insert(readingsTable)
    .values({ name, impedance, temperature, pH, microbial, status, confidence })
    .returning();

  const response = SubmitReadingResponse.parse({
    id: inserted.id,
    name: inserted.name,
    impedance: inserted.impedance,
    temperature: inserted.temperature,
    pH: inserted.pH,
    microbial: inserted.microbial,
    status: inserted.status,
    confidence: inserted.confidence,
    timestamp: inserted.timestamp.toISOString(),
  });

  res.json(response);
});

router.get("/readings", authenticate, async (_req, res) => {
  const rows = await db
    .select()
    .from(readingsTable)
    .orderBy(desc(readingsTable.timestamp));

  const readings = rows.map((r) => ({
    id: r.id,
    name: r.name,
    impedance: r.impedance,
    temperature: r.temperature,
    pH: r.pH,
    microbial: r.microbial,
    status: r.status,
    confidence: r.confidence,
    timestamp: r.timestamp.toISOString(),
  }));

  const response = GetReadingsResponse.parse({ readings, total: readings.length });
  res.json(response);
});

export default router;
