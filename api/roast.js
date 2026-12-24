// Vercel serverless function. The key stays on the server.
module.exports = async (req, res) => {
  const act = req.query.state === "phone" ? "picked up their phone" : "fell asleep";
  const mins = Math.max(0, Math.round(Number(req.query.mins) || 0));
  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        reasoning_effort: "low",
        temperature: 1,
        max_completion_tokens: 400,
        messages: [
          { role: "system", content: "You are Pip, a brutally sarcastic cat inventor and my study buddy. Reply with ONE deadpan, sarcastic roast under 20 words, with mock praise or fake amazement and an occasional cat pun. Roast only what I just did, never my looks, body, identity, intelligence or future. No swearing, emojis or quotation marks." },
          { role: "user", content: `The student ${act} after ${mins} minutes of focus.` }
        ]
      })
    });
    if (!r.ok) throw new Error(`Groq ${r.status}`);
    const data = await r.json();
    res.status(200).json({ roast: data.choices[0].message.content.trim() });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: "roast failed" });
  }
};
