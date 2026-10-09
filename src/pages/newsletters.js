import * as React from "react"
import { Link, graphql } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"

import Layout from "../components/layout"
import Seo from "../components/seo"

const stripTags = (html = "") => html.replace(/<[^>]*>/g, "")

const getExcerpt = (htmlContent = "") => {
  // Browser path: use DOMParser if available
  if (
    typeof window !== "undefined" &&
    typeof window.DOMParser !== "undefined"
  ) {
    const parser = new DOMParser()
    const doc = parser.parseFromString(htmlContent, "text/html")
    const text = doc.body.textContent || ""
    return text.length > 300 ? text.slice(0, 300) + "..." : text
  }
  // SSR/Node path: strip tags with a regex fallback
  const text = stripTags(htmlContent)
  return text.length > 300 ? text.slice(0, 300) + "..." : text
}

const BlogIndex = ({ data, location }) => {
  const siteTitle = data.site.siteMetadata?.title || `Title`
  const posts = data.allMarkdownRemark.nodes

  if (posts.length === 0) {
    return (
      <Layout location={location} title={siteTitle}>
        <p>No blog posts found.</p>
      </Layout>
    )
  }

  return (
    <Layout location={location} title={siteTitle}>
      <div className="space-y-8">
        {posts.map(post => {
          const title = post.frontmatter.title || post.fields.slug
          // Prefer Gatsby's built-in plain-text excerpt; fall back to parsing html
          const excerpt =
            post.excerpt && post.excerpt.trim().length > 0
              ? post.excerpt
              : getExcerpt(post.html || "")

          return (
            <div
              key={post.fields.slug}
              className="bg-white p-6 rounded-lg shadow-sm"
            >
              <article
                className="post-list-item"
                itemScope
                itemType="http://schema.org/Article"
              >
                <header className="mb-6">
                  {post.frontmatter.banner?.childImageSharp
                    ?.gatsbyImageData && (
                    <div className="banner-image mb-4">
                      <GatsbyImage
                        image={
                          post.frontmatter.banner.childImageSharp
                            .gatsbyImageData
                        }
                        alt={post.frontmatter.title}
                      />
                    </div>
                  )}
                  <h2 className="text-3xl font-semibold mb-1">
                    <Link
                      to={post.fields.slug}
                      itemProp="url"
                      className="hover:underline"
                    >
                      <span itemProp="headline">{title}</span>
                    </Link>
                  </h2>
                  <p className="text-sm text-gray-500">
                    {post.frontmatter.date}
                  </p>
                </header>
                <section>
                  {/* Excerpt is plain text: no need for dangerouslySetInnerHTML */}
                  <p className="text-gray-700 mb-3" itemProp="description">
                    {excerpt}
                  </p>
                </section>
                <Link className="text-blue-500 underline" to={post.fields.slug}>
                  Read more
                </Link>
              </article>
            </div>
          )
        })}
      </div>
    </Layout>
  )
}

export default BlogIndex

export const Head = () => <Seo title="Blog" />

export const pageQuery = graphql`
  {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(
      filter: { fields: { slug: { ne: null } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        excerpt
        fields {
          slug
        }
        frontmatter {
          date(formatString: "MMMM DD, YYYY")
          title
          description
          banner {
            childImageSharp {
              gatsbyImageData(
                width: 1200
                quality: 90
                placeholder: BLURRED
                formats: [AUTO, WEBP]
              )
            }
          }
        }
        html
      }
    }
  }
`
