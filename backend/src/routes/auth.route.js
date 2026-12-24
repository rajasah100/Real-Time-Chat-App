import express from "express";

const router = express.Router();

router.get("/signin", (req, res) => {
    res.send("Sign In Route");
});

router.get("/signup", (req, res) => {
    res.send("Sign Up Route");
});

export default router;