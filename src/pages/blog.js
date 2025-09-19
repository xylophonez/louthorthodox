import * as React from "react"
import { Link, graphql } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"

import Layout from "../components/layout"
import Seo from "../components/seo"

const BlogIndex = ({ data, location }) => {
  const siteTitle = data.site.siteMetadata?.title || `Title`
  const posts = data.allMarkdownRemark.nodes

  // Function to safely extract the first 300 characters from HTML
  const getExcerpt = (htmlContent) => {
    // Create a temporary DOM element to parse the HTML content
    const parser = new DOMParser()
    const doc = parser.parseFromString(htmlContent, "text/html")
    
    // Extract the plain text content from the parsed HTML
    const text = doc.body.textContent || ""
    
    // Return the first 300 characters, with "..." if it's longer
    return text.length > 300 ? text.slice(0, 300) + "..." : text
  }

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
          const excerpt = post.html ? getExcerpt(post.html) : post.excerpt

          return (
            <div key={post.fields.slug} className="bg-white p-6 rounded-lg shadow-sm">
              <article
                className="post-list-item"
                itemScope
                itemType="http://schema.org/Article"
              >
                <header className="mb-6">
                  {post.frontmatter.banner?.childImageSharp?.gatsbyImageData && (
                    <div className="banner-image mb-4">
                      <GatsbyImage
                        image={post.frontmatter.banner.childImageSharp.gatsbyImageData}
                        alt={post.frontmatter.title}
                      />
                    </div>
                  )}
                  <h2 className="text-3xl font-semibold mb-1">
                    <Link to={post.fields.slug} itemProp="url" className="hover:underline">
                      <span itemProp="headline">{title}</span>
                    </Link>
                  </h2>
                  <p className="text-sm text-gray-500">{post.frontmatter.date}</p>
                </header>
                <section>
                  <p
                    className="text-gray-700 mb-3"
                    dangerouslySetInnerHTML={{
                      __html: excerpt,
                    }}
                    itemProp="description"
                  />
                </section>
                <Link className="text-blue-500 underline" to={post.fields.slug}>Read more</Link>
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
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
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
        rawMarkdownBody
      }
    }
  }
`
