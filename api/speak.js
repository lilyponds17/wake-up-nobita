// Vercel serverless function for Groq text-to-speech. The API key stays on the server.
module.exports = async (req, res) => {
  const raw = String(req.query.text || (req.body && req.body.text) || "").trim();
  if (!raw) {
    res.status(400).json({ error: "missing text" });
    return;
  }
  const input = raw.slice(0, 199);
  try {
    const r = await fetch("https://api.groq.com/openai/v1/audio/speech", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "canopylabs/orpheus-v1-english",
        voice: "troy",
        response_format: "wav",
        input
      })
    });
    if (!r.ok) throw new Error(`Groq TTS ${r.status}`);
    const audio = Buffer.from(await r.arrayBuffer());
    res.setHeader("Content-Type", "audio/wav");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.status(200).send(audio);
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: "speak failed" });
  }
};
