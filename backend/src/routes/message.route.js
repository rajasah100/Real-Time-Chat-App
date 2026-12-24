import express from "express";

const router = express.Router();

router.get("/messages", (req, res) => {
    res.send("Messages Route");
});


export default router;