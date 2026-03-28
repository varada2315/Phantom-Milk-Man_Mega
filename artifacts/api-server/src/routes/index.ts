import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import readingsRouter from "./readings";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(readingsRouter);

export default router;
