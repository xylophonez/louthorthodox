// /api/file - read, write and delete individual content files.
//
//   GET    ?path=content/blog/foo/index.md        -> { content(base64), sha }
//   PUT    { path, content(base64), message, sha?, skipDeploy? }
//   DELETE { path, sha, message }
//
// Writes become commits on the deploy branch, so Vercel rebuilds the site.
// skipDeploy adds [vercel skip] to the commit message; the panel uses it for
// image uploads so only the final metadata commit triggers one build.
const {
  requireAuth,
  github,
  isAllowedFile,
  REPO,
  BRANCH,
  MAX_FILE_BYTES,
} = require("./_lib/panel")

const COMMITTER = {
  name: "Site Panel",
  email: "panel@louthorthodox.uk",
}

// Vercel refuses to build a commit whose git author is not a member of the
// team (it blocks the deployment with COMMIT_AUTHOR_REQUIRED), and "Site
// Panel" is not a GitHub user at all. So panel edits are *authored* by the
// site owner and only *committed* by the panel; the editor's own name is
// already appended to the commit message by the panel itself.
const AUTHOR = {
  name: process.env.PANEL_COMMIT_AUTHOR_NAME || "xylophonez",
  email: process.env.PANEL_COMMIT_AUTHOR_EMAIL || "xylophonezygote@gmail.com",
}

const { validate, PAGE_KEYS } = require("./_lib/validate")

function cleanMessage(message, fallback) {
  const text = String(message || fallback)
    .replace(/[\r\n]+/g, " ")
    .slice(0, 200)
  return text
}

module.exports = async (req, res) => {
  if (!requireAuth(req, res)) return

  if (req.method === "GET") {
    const path = req.query.path
    if (!isAllowedFile(path)) {
      res.status(400).json({ error: `File not editable: ${path}` })
      return
    }
    const { status, data } = await github(
      `/repos/${REPO}/contents/${encodeURI(path)}?ref=${BRANCH}`
    )
    if (status !== 200 || Array.isArray(data)) {
      res
        .status(status === 404 ? 404 : 502)
        .json({ error: data?.message || "GitHub error", status })
      return
    }
    // Contents API omits inline content for files > 1MB; fetch the blob then.
    if (!data.content && data.sha) {
      const blob = await github(`/repos/${REPO}/git/blobs/${data.sha}`)
      if (blob.status === 200) {
        res.status(200).json({ content: blob.data.content, sha: data.sha })
        return
      }
    }
    res.status(200).json({ content: data.content, sha: data.sha })
    return
  }

  if (req.method === "PUT") {
    const { path, content, message, sha, skipDeploy } = req.body || {}
    if (!isAllowedFile(path)) {
      res.status(400).json({ error: `File not editable: ${path}` })
      return
    }
    if (typeof content !== "string") {
      res.status(400).json({ error: "Missing content" })
      return
    }
    const decodedBytes = Math.floor((content.length * 3) / 4)
    if (decodedBytes > MAX_FILE_BYTES) {
      res.status(413).json({
        error: `File too large (${Math.round(
          decodedBytes / 1024
        )} KB). Maximum is ${Math.round(MAX_FILE_BYTES / 1024)} KB.`,
      })
      return
    }
    // Refuse invalid JSON so a typo can never break the site build.
    if (path.toLowerCase().endsWith(".json") || PAGE_KEYS[path]) {
      try {
        validate(path, Buffer.from(content, "base64").toString("utf8"))
      } catch (e) {
        res.status(400).json({ error: e.message })
        return
      }
    }

    let fullMessage = cleanMessage(message, `panel: update ${path}`)
    if (skipDeploy) fullMessage += " [vercel skip]"

    const body = {
      message: fullMessage,
      content,
      branch: BRANCH,
      committer: COMMITTER,
      author: AUTHOR,
    }
    if (sha) body.sha = sha

    const { status, data } = await github(
      `/repos/${REPO}/contents/${encodeURI(path)}`,
      { method: "PUT", body: JSON.stringify(body) }
    )
    if (status !== 200 && status !== 201) {
      const hint =
        status === 409
          ? " Someone else may have saved at the same time - reload and try again."
          : ""
      res
        .status(502)
        .json({ error: (data?.message || "GitHub error") + hint, status })
      return
    }
    res.status(200).json({ ok: true, sha: data.content?.sha })
    return
  }

  if (req.method === "DELETE") {
    const { path, sha, message } = req.body || {}
    if (
      PAGE_KEYS[path] ||
      [
        "content/copy/site.json",
        "content/copy/events.json",
        "src/data/service-exceptions.json",
        "content/galleries/galleries.json",
        "content/videos/videos.json",
      ].includes(path)
    ) {
      res
        .status(400)
        .json({ error: "Required site content cannot be deleted." })
      return
    }
    if (!isAllowedFile(path)) {
      res.status(400).json({ error: `File not editable: ${path}` })
      return
    }
    if (!sha) {
      res.status(400).json({ error: "Missing sha" })
      return
    }
    const { status, data } = await github(
      `/repos/${REPO}/contents/${encodeURI(path)}`,
      {
        method: "DELETE",
        body: JSON.stringify({
          message: cleanMessage(message, `panel: delete ${path}`),
          sha,
          branch: BRANCH,
          committer: COMMITTER,
          author: AUTHOR,
        }),
      }
    )
    if (status !== 200) {
      res.status(502).json({ error: data?.message || "GitHub error", status })
      return
    }
    res.status(200).json({ ok: true })
    return
  }

  res.status(405).json({ error: "Method not allowed" })
}
