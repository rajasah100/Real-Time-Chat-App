import express from "express";
import { signup } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signup", signup);

router.get("/signup", (req, res) => {
    res.send("Sign Up Route");
});

export default router;