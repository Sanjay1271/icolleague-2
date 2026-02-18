import express from "express";
import OpenAI from "openai";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

router.post("/", auth, async (req, res) => {
    try {
        const { message } = req.body;

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a helpful company HR assistant." },
                { role: "user", content: message }
            ]
        });

        res.json({ reply: response.choices[0].message.content });

    } catch (err) {
        res.status(500).json({ msg: "AI Error" });
    }
});

export default router;
app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        const completion = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are iColleague, a helpful company employee assistant." },
                { role: "user", content: userMessage }
            ]
        });

        res.json({ reply: completion.choices[0].message.content });

    } catch (err) {
        console.error(err);
        res.json({ reply: "Sorry, server error." });
    }
});
