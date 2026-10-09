// POST /api/auth - checks the panel password. Used by the login screen.
const { requireAuth } = require("./_lib/panel")

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" })
    return
  }
  if (!requireAuth(req, res)) return
  res.status(200).json({ ok: true })
}
