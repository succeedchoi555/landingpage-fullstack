export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { name, phone, business, message } = req.body || {};
  if (!name || !phone || !business) {
    return res.status(400).json({ message: "필수 항목이 누락되었습니다." });
  }

  const leadPayload = {
    name,
    phone,
    business,
    message: message || "",
    createdAt: new Date().toISOString()
  };

  console.log("NEW_LEAD", {
    ...leadPayload
  });

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (webhookUrl) {
    fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(leadPayload)
    }).catch((error) => {
      console.error("GOOGLE_SHEETS_WEBHOOK_ERROR", error);
    });
  }

  return res.status(200).json({ ok: true });
}
