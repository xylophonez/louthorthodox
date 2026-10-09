// GET /api/list?dir=content/blog - lists a directory in the repo.
const {
  requireAuth,
  github,
  isAllowedDir,
  REPO,
  BRANCH,
} = require("./_lib/panel")

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" })
    return
  }
  if (!requireAuth(req, res)) return

  const dir = req.query.dir
  if (!isAllowedDir(dir)) {
    res.status(400).json({ error: `Directory not editable: ${dir}` })
    return
  }

  const { status, data } = await github(
    `/repos/${REPO}/contents/${encodeURI(dir)}?ref=${BRANCH}`
  )

  if (status === 404) {
    res.status(200).json({ entries: [] })
    return
  }
  if (status !== 200 || !Array.isArray(data)) {
    res.status(502).json({ error: data?.message || "GitHub error", status })
    return
  }

  res.status(200).json({
    entries: data.map(entry => ({
      name: entry.name,
      path: entry.path,
      type: entry.type,
      sha: entry.sha,
      size: entry.size,
    })),
  })
}
