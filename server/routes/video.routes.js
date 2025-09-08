import { Router } from "express";
import { getVideoIds } from "../controllers/video.controller.js"

const router = Router();

router.get('/', getVideoIds);

export default router;