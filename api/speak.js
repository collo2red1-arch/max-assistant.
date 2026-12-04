module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const text = (req.body && req.body.text) || "";
  const r = await fetch("https://api.fish.audio/v1/tts", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.FISH_API_KEY,
      "Content-Type": "application/json",
      model: "s1"
    },
    body: JSON.stringify({
      text: text,
      reference_id: "612b878b113047d9a770c069c8b4fdfe",
      format: "mp3"
    })
  });
  if (!r.ok) return res.status(500).send(await r.text());
  const buf = Buffer.from(await r.arrayBuffer());
  res.setHeader("Content-Type", "audio/mpeg");
  res.send(buf);
};
