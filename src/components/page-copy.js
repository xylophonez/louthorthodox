import * as React from "react"

const PageCopy = ({ page }) => (
  <section>
    <h1 className="text-4xl font-bold mb-8">{page.frontmatter.title}</h1>
    {page.frontmatter.subtitle && (
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">
        {page.frontmatter.subtitle}
      </h2>
    )}
    <div
      className="copy-prose"
      dangerouslySetInnerHTML={{ __html: page.html }}
    />
  </section>
)

export default PageCopy
