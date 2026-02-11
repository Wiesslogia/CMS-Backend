import express from "express";
import {createArtifact} from "../controller/artifact.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import {upload}  from "../middleware/uploads.middleware.js";

const router = express.Router();

router.post("/",authMiddleware,upload.single("file"),createArtifact);
router.post("/", authMiddleware, createArtifact);
// router.get("/", authMiddleware, getArtifacts);
// router.get("/:id", authMiddleware, getArtifactById);
// router.put("/:id", authMiddleware, updateArtifact);
// router.delete("/:id", authMiddleware, deleteArtifact);

export default router;
