module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ balasan: "Gunakan metode POST." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const pesanUser = body?.pesanUser;
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(200).json({ balasan: "⚠️ GROQ_API_KEY belum terbaca di Vercel!" });
    }

    const response = await fetch("https://groq.com", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey.trim()}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: "Kamu adalah asisten AI yang ramah, singkat, dan membantu." },
          { role: "user", content: pesanUser || "Halo" }
        ]
      })
    });

    const rawText = await response.text();
    let data;
    try {
      data = JSON.parse(rawText);
    } catch (e) {
      return res.status(200).json({ balasan: `⚠️ Respon aneh dari Groq (${response.status}): ${rawText.slice(0, 120)}` });
    }

    if (!response.ok) {
      return res.status(200).json({ 
        balasan: `⚠️ Error Groq: ${data.error?.message || "Gagal memproses"}` 
      });
    }

    res.status(200).json({ balasan: data.choices[0].message.content });
  } catch (err) {
    res.status(200).json({ balasan: `⚠️ Error Server: ${err.message}` });
  }
};

