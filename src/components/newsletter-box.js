import * as React from "react"
import { useStaticQuery, graphql, Link } from "gatsby"

const NewsletterBox = () => {
  const data = useStaticQuery(graphql`
    query {
      allMarkdownRemark(
        sort: { frontmatter: { date: DESC } }
        limit: 5
      ) {
        nodes {
          frontmatter {
            title
            date(formatString: "MMMM YYYY")
          }
          fields {
            slug
          }
        }
      }
    }
  `)

  const posts = data.allMarkdownRemark.nodes

  return (
    <div className="p-6 border rounded-lg shadow-sm">
      <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Newsletters</h2>
      <div className="space-y-4">
        {posts.map((post, index) => (
          <Link 
            key={post.fields.slug}
            to={post.fields.slug}
            className="block hover:bg-gray-50 -mx-2 px-2 py-1 rounded-md"
          >
            <div className="font-medium">{post.frontmatter.date}:</div>
            <div className="text-gray-600">{post.frontmatter.title}</div>
          </Link>
        ))}
      </div>
      <Link 
        to="/blog" 
        className="inline-block mt-6 text-blue-600 hover:text-blue-800 font-medium"
      >
        View all newsletters →
      </Link>
    </div>
  )
}

export default NewsletterBox
