import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

// Zoho will call this
app.post("/zobot", async (req, res) => {
  const userMessage = req.body.request?.message?.text || "";

  // Send message to your AI (OriAgent/ChatX API)
  const aiResp = await axios.post(
    "https://api.oriagent.com/v1/",
    { message: userMessage },
    { headers: { Authorization: "Bearer app-v0vEAaqYP5zVfYSH0dVZozzp" } }
  );

  const reply = aiResp.data.answer || "Sorry, I have no answer.";

  // Reply back to Zoho in their format
  res.json({
    action: "reply",
    replies: [reply]
  });
});

app.listen(3000, () => console.log("Bot running"));
