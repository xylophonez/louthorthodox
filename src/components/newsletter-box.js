import * as React from "react"
import site from "../../content/copy/site.json"
import { useStaticQuery, graphql, Link } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"

const NewsletterBox = () => {
  const data = useStaticQuery(graphql`
    query {
      allMarkdownRemark(
        filter: { fields: { slug: { ne: null } } }
        sort: { frontmatter: { date: DESC } }
        limit: 5
      ) {
        nodes {
          frontmatter {
            title
            date(formatString: "MMMM YYYY")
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
          fields {
            slug
          }
        }
      }
    }
  `)

  const posts = data.allMarkdownRemark.nodes
  console.log(posts)

  return (
    <div className="p-6 border rounded-lg shadow-sm">
      <h2 className="text-2xl font-semibold mb-4 border-b pb-2">
        {site.newsletterTitle}
      </h2>
      <div className="space-y-4">
        {posts.map((post, index) => (
          <Link
            key={post.fields.slug}
            to={post.fields.slug}
            className="block hover:bg-gray-50 -mx-2 px-2 py-1 rounded-md"
          >
            {post.frontmatter.banner &&
              post.frontmatter.banner.childImageSharp && (
                <GatsbyImage
                  image={
                    post.frontmatter.banner.childImageSharp.gatsbyImageData
                  }
                  alt={post.frontmatter.title}
                  className="mb-2"
                />
              )}
            <div className="text-xl text-gray-600">
              {post.frontmatter.title}
            </div>
          </Link>
        ))}
      </div>
      {/*<Link 
        to="/blog" 
        className="inline-block mt-6 text-blue-600 hover:text-blue-800 font-medium"
      >
        View all newsletters →
      </Link>*/}
    </div>
  )
}

export default NewsletterBox
