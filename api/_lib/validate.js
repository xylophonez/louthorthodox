const PAGE_KEYS = {
  "content/copy/about.md": "about",
  "content/copy/st-aethelheard.md": "st-aethelheard",
  "content/copy/contact.md": "contact",
  "content/copy/services.md": "services",
  "content/copy/icon-workshops.md": "icon-workshops",
  "content/copy/locations.md": "locations",
}

const requiredText = value =>
  typeof value === "string" && value.trim().length > 0
const localPath = value =>
  typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
const time = value =>
  typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
const date = value =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) &&
  new Date(value).toISOString().slice(0, 10) === value

function validate(path, text) {
  if (PAGE_KEYS[path]) {
    const key = text
      .match(/^key:\s*(.+)$/m)?.[1]
      ?.trim()
      .replace(/^['"]|['"]$/g, "")
    if (
      !text.startsWith("---\n") ||
      key !== PAGE_KEYS[path] ||
      !/^title:\s*\S/m.test(text)
    )
      throw new Error("Page heading and original page key are required.")
  }
  if (!path.endsWith(".json")) return
  const data = JSON.parse(text)
  if (path === "content/copy/site.json") {
    if (
      !requiredText(data.contact?.phone) ||
      typeof data.contact?.email !== "string" ||
      !requiredText(data.service?.churchName) ||
      !requiredText(data.service?.address) ||
      !requiredText(data.service?.title) ||
      !time(data.service?.time) ||
      !Number.isInteger(data.service?.weekday) ||
      data.service.weekday < 0 ||
      data.service.weekday > 6 ||
      typeof data.service?.mapSrc !== "string" ||
      !data.service.mapSrc.startsWith("https://www.google.com/maps/embed?")
    )
      throw new Error(
        "Supply valid contact details, church, address, service title, weekday (0–6), HH:MM time and a Google Maps embed URL."
      )
    if (
      !requiredText(data.home?.title) ||
      typeof data.home?.subtitle !== "string" ||
      !requiredText(data.nav?.siteTitle?.main) ||
      typeof data.nav?.siteTitle?.sub !== "string" ||
      !Array.isArray(data.nav?.links) ||
      data.nav.links.some(
        link => !requiredText(link.text) || !localPath(link.target)
      )
    )
      throw new Error(
        "Supply home and navigation text, with local navigation links."
      )
    for (const key of [
      "footer",
      "eventsTitle",
      "newsletterTitle",
      "serviceHeading",
      "nextServiceHeading",
      "calendarHeading",
      "galleryHeading",
      "galleryEmpty",
      "galleryShareHeading",
      "galleryShareText",
      "videosHeading",
    ]) {
      if (!requiredText(data[key])) throw new Error(`${key} must not be empty.`)
    }
    if (
      !data.workshopCaptions ||
      typeof data.workshopCaptions !== "object" ||
      Array.isArray(data.workshopCaptions) ||
      Object.values(data.workshopCaptions).some(
        value => typeof value !== "string"
      )
    )
      throw new Error(
        "Workshop captions must be text values keyed by image filename."
      )
  }
  if (
    path === "content/copy/events.json" &&
    (!Array.isArray(data.events) ||
      data.events.some(
        event =>
          !requiredText(event.title) ||
          !requiredText(event.schedule) ||
          (event.to && !localPath(event.to))
      ))
  )
    throw new Error(
      "Events need a title, schedule and optional local page link."
    )
  if (path === "src/data/service-exceptions.json") {
    if (
      !Array.isArray(data.exceptions) ||
      data.exceptions.some(
        item =>
          !date(item.date) ||
          !requiredText(item.title) ||
          ![undefined, "", "replacement", "cancelled"].includes(item.type) ||
          (item.type !== "cancelled" &&
            (!time(item.time) || !requiredText(item.location)))
      )
    )
      throw new Error(
        "Schedule entries need a valid date and title, and non-cancelled services need HH:MM time and location."
      )
    if (
      new Set(data.exceptions.map(item => item.date)).size !==
      data.exceptions.length
    )
      throw new Error("Only one schedule change per date is supported.")
  }
  if (
    path === "content/galleries/galleries.json" &&
    !Array.isArray(data.galleries)
  )
    throw new Error("Galleries must be a list.")
  if (path === "content/videos/videos.json" && !Array.isArray(data.videos))
    throw new Error("Videos must be a list.")
}

module.exports = { validate, PAGE_KEYS }
