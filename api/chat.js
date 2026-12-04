export default async function handler(req, res) {
  const { pesanUser } = req.body;

  const response = await fetch("https://groq.com", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "Kamu adalah asisten AI yang ramah, singkat, dan membantu." },
        { role: "user", content: pesanUser }
      ]
    })
  });

  const data = await response.json();
  res.status(200).json({ balasan: data.choices[0].message.content });
}
