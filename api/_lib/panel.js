// Shared helpers for the /panel content-editing API.
//
// Requires two environment variables (set in the Vercel dashboard):
//   PANEL_PASSWORD - shared password editors type into /panel
//   GITHUB_TOKEN   - fine-grained PAT with Contents read/write on this repo
//
// Optional:
//   GITHUB_REPO    - owner/repo (defaults to xylophonez/louthorthodox)
//   GITHUB_BRANCH  - branch to commit to (defaults to main)

const crypto = require("crypto")

const REPO = process.env.GITHUB_REPO || "xylophonez/louthorthodox"
const BRANCH = process.env.GITHUB_BRANCH || "main"

// Paths the panel may read and write. Everything else is refused, so a
// leaked panel password can never touch site code or config.
const ALLOWED_PREFIXES = [
  "content/blog/",
  "content/galleries/",
  "content/copy/",
]
const ALLOWED_FILES = [
  "content/videos/videos.json",
  "src/data/service-exceptions.json",
]
const ALLOWED_EXTENSIONS = [
  ".md",
  ".json",
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
]

// Max decoded file size the API will accept. Vercel caps request bodies at
// 4.5 MB, and base64 adds ~33%, so this is close to the practical ceiling.
const MAX_FILE_BYTES = 3 * 1024 * 1024

function normalizePath(p) {
  if (typeof p !== "string" || p.length === 0 || p.length > 500) return null
  if (p.includes("..") || p.includes("\\") || p.includes("\0")) return null
  if (p.startsWith("/") || p.endsWith("/")) return null
  if (!/^[A-Za-z0-9._\-\/ ]+$/.test(p)) return null
  return p
}

function isAllowedFile(p) {
  const path = normalizePath(p)
  if (!path) return false
  if (ALLOWED_FILES.includes(path)) return true
  if (!ALLOWED_PREFIXES.some(prefix => path.startsWith(prefix))) return false
  return ALLOWED_EXTENSIONS.some(ext => path.toLowerCase().endsWith(ext))
}

function isAllowedDir(p) {
  const path = normalizePath(p)
  if (!path) return false
  const dir = path + "/"
  return ALLOWED_PREFIXES.some(
    prefix => dir.startsWith(prefix) || prefix.startsWith(dir)
  )
}

function timingSafeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest()
  const hb = crypto.createHash("sha256").update(String(b)).digest()
  return crypto.timingSafeEqual(ha, hb)
}

// Checks Basic auth against PANEL_PASSWORD. Sends the error response and
// returns false when not authorised.
function requireAuth(req, res) {
  const password = process.env.PANEL_PASSWORD
  if (!password || !process.env.GITHUB_TOKEN) {
    res.status(503).json({
      error:
        "Panel is not configured: set PANEL_PASSWORD and GITHUB_TOKEN in the Vercel project settings.",
    })
    return false
  }

  const header = req.headers.authorization || ""
  let supplied = ""
  if (header.startsWith("Basic ")) {
    try {
      const decoded = Buffer.from(header.slice(6), "base64").toString("utf8")
      supplied = decoded.slice(decoded.indexOf(":") + 1)
    } catch (e) {
      supplied = ""
    }
  }

  if (!supplied || !timingSafeEqual(supplied, password)) {
    res.status(401).json({ error: "Wrong password." })
    return false
  }
  return true
}

async function github(path, options = {}) {
  const response = await fetch(`https://api.github.com${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "louthorthodox-panel",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
    },
  })
  const text = await response.text()
  let data = null
  try {
    data = text ? JSON.parse(text) : null
  } catch (e) {
    data = { raw: text }
  }
  return { status: response.status, data }
}

module.exports = {
  REPO,
  BRANCH,
  MAX_FILE_BYTES,
  isAllowedFile,
  isAllowedDir,
  requireAuth,
  github,
}
