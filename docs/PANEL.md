# Site panel

Editors sign in at https://www.louthorthodox.uk/panel/ using their own name and
the same shared password as the Grimsby Orthodox panel. The name labels the
change history; there is no separate username/account to create.

## What editors can change

- **News posts**: create, edit and delete newsletters, preview Markdown, upload
  inline pictures and replace banner pictures.
- **Service schedule**: add special services, replace a regular service or cancel
  a date. Only one entry per date is supported. Cancelled services remain visible
  in the calendar rather than silently disappearing.
- **Events**: add, edit or remove home-page activities and announcements. Links
  must be local paths, for example `/icon-workshops`.
- **Photo galleries**: create galleries, upload photographs and edit captions.
- **Videos**: edit existing metadata; video-file uploads still go via the webmaster.
- **Page text**: edit home-page headings, navigation, footer, contact details,
  regular service settings, gallery labels, workshop captions, and the About,
  Saint Aethelheard, Contact, Services, Icon workshops and Locations text pages.

Under Page text, `service.weekday` is 0 for Sunday through 6 for Saturday, and
`service.time` is a 24-hour time. Those settings drive the calendar and next-service
card; exceptional dates go under Service schedule. Contact-person details are in
the Contact page text. Navigation links are an advanced JSON field: keep the
list format and use local paths. Image-file names in workshop captions must stay
unchanged. Existing workshop photographs and the saint's image are retained.

Press the relevant **Save** button. A successful save commits content to this
repository's `main` branch and triggers a Vercel build. The public website updates
after that build finishes, normally in a few minutes. Refresh/reopen the editor
if another editor has saved the same file since you opened it.

## Deployment configuration

Production Vercel project: `louthorthodox`.

- `PANEL_PASSWORD`: the existing shared Grimsby password.
- `GITHUB_TOKEN`: fine-grained token with Contents read/write on this repository.
- `GITHUB_REPO`: `xylophonez/louthorthodox` (also the code default).
- `GITHUB_BRANCH`: `main`.
- Optional `PANEL_COMMIT_AUTHOR_NAME` and `PANEL_COMMIT_AUTHOR_EMAIL`: default to
  the site owner's GitHub identity so Vercel accepts editor-triggered builds.

The API permits only content paths; code and configuration are not editable.
Required content files cannot be deleted. JSON settings and service/event entries
are validated before committing. Page copy is separate from blog posts and does
not appear in newsletters or RSS. Upload commits carry a trailing `[vercel skip]`
marker; the final metadata save triggers the build.

Build with Node 22, matching production: `npm ci --legacy-peer-deps` then
`npm run build`. Do not commit passwords, tokens or local preview credentials.
